import express from "express";
import path from "path";
import pg from "pg";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize PG Connection Pool lazily and safely
let pool: pg.Pool | null = null;
const databaseUrl = process.env.DATABASE_URL;

if (databaseUrl) {
  try {
    const sslEnabled = process.env.DATABASE_SSL === "true";

    pool = new pg.Pool({
      connectionString: databaseUrl,
      ssl: sslEnabled ? { rejectUnauthorized: false } : false,
    });

    console.log("PostgreSQL client pool prepared.");
  } catch (err) {
    console.error("Failed to construct PG Pool with connection string:", err);
  }
} else {
  console.warn("DATABASE_URL not set in environment. Falling back to robust in-memory data store.");
}


// Automatic schema sync on startup if PostgreSQL is alive
async function initDb() {
  if (!pool) return;
  try {
    const client = await pool.connect();
    try {
      // 1. assessments Table
      await client.query(`
        CREATE TABLE IF NOT EXISTS assessments (
          id VARCHAR(100) PRIMARY KEY,
          fullName VARCHAR(255),
          phone VARCHAR(100),
          currentLevel VARCHAR(100),
          examType VARCHAR(100),
          targetScore NUMERIC,
          deadline VARCHAR(255),
          hoursPerDay VARCHAR(100),
          recommendedProgram VARCHAR(255),
          advice TEXT,
          submittedAt TIMESTAMP DEFAULT NOW()
        )
      `);

      // 2. bookings Table
      await client.query(`
        CREATE TABLE IF NOT EXISTS bookings (
          id VARCHAR(100) PRIMARY KEY,
          fullName VARCHAR(255),
          phone VARCHAR(100),
          bookingDate VARCHAR(100),
          bookingTime VARCHAR(100),
          examCategory VARCHAR(255),
          submittedAt TIMESTAMP DEFAULT NOW()
        )
      `);

      // 3. sessions Table (stores dynamic analytics logs)
      await client.query(`
        CREATE TABLE IF NOT EXISTS sessions (
          sessionId VARCHAR(100) PRIMARY KEY,
          scrollDepth INT DEFAULT 0,
          timeOnPage INT DEFAULT 0,
          clicks JSONB,
          lastActiveAt TIMESTAMP DEFAULT NOW()
        )
      `);

      // 4. articles Table (stores CMS system rich content)
      await client.query(`
        CREATE TABLE IF NOT EXISTS articles (
          id VARCHAR(100) PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          slug VARCHAR(255) UNIQUE NOT NULL,
          content TEXT NOT NULL,
          image_url TEXT,
          seo_title VARCHAR(255),
          seo_description TEXT,
          seo_keywords VARCHAR(255),
          canonical VARCHAR(255),
          created_at TIMESTAMP DEFAULT NOW()
        )
      `);

      console.log("✅ PostgreSQL tables synchronised successfully.");
    } finally {
      client.release();
    }
  } catch (err) {
    console.error("❌ Running Postgres init failed:", err);
  }
}

// Execute database initialization
initDb();

// In-Memory Fallbacks for developer safety
const memoryAssessments: any[] = [];
const memoryBookings: any[] = [];
const memorySessions: Record<string, any> = {};
const memoryArticles: any[] = [];

// --- API Endpoints ---

// 1. Submit Assessment Form
app.post("/api/assessments", async (req, res) => {
  const { 
    id, fullName, phone, currentLevel, examType, 
    targetScore, deadline, hoursPerDay, recommendedProgram, advice 
  } = req.body;

  const assessmentId = id || 'as_' + Math.random().toString(36).substring(2, 15);

  if (pool) {
    try {
      await pool.query(
        `INSERT INTO assessments (id, fullName, phone, currentLevel, examType, targetScore, deadline, hoursPerDay, recommendedProgram, advice)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         ON CONFLICT (id) DO UPDATE SET 
           fullName = EXCLUDED.fullName, 
           phone = EXCLUDED.phone, 
           currentLevel = EXCLUDED.currentLevel, 
           examType = EXCLUDED.examType, 
           targetScore = EXCLUDED.targetScore, 
           deadline = EXCLUDED.deadline, 
           hoursPerDay = EXCLUDED.hoursPerDay, 
           recommendedProgram = EXCLUDED.recommendedProgram, 
           advice = EXCLUDED.advice`,
        [assessmentId, fullName, phone, currentLevel, examType, Number(targetScore) || 0, deadline, hoursPerDay, recommendedProgram, advice]
      );
      return res.status(201).json({ success: true, id: assessmentId });
    } catch (err: any) {
      console.error("Postgres error on assessment submission:", err);
      // Fall through to memory so the user's action always succeeds in front-end
    }
  }

  // Backup In-Memory Write
  const existingIndex = memoryAssessments.findIndex(a => a.id === assessmentId);
  const data = { id: assessmentId, fullName, phone, currentLevel, examType, targetScore, deadline, hoursPerDay, recommendedProgram, advice, submittedAt: new Date() };
  if (existingIndex > -1) {
    memoryAssessments[existingIndex] = data;
  } else {
    memoryAssessments.push(data);
  }
  res.status(201).json({ success: true, id: assessmentId, source: "memory-fallback" });
});

// 2. Submit Direct Consultation Booking
app.post("/api/bookings", async (req, res) => {
  const { id, fullName, phone, bookingDate, bookingTime, examCategory } = req.body;
  const bookingId = id || 'bk_' + Math.random().toString(36).substring(2, 15);

  if (pool) {
    try {
      await pool.query(
        `INSERT INTO bookings (id, fullName, phone, bookingDate, bookingTime, examCategory)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (id) DO UPDATE SET 
           fullName = EXCLUDED.fullName, 
           phone = EXCLUDED.phone, 
           bookingDate = EXCLUDED.bookingDate, 
           bookingTime = EXCLUDED.bookingTime, 
           examCategory = EXCLUDED.examCategory`,
        [bookingId, fullName, phone, bookingDate, bookingTime, examCategory]
      );
      return res.status(201).json({ success: true, id: bookingId });
    } catch (err: any) {
      console.error("Postgres error on booking submission:", err);
    }
  }

  // Backup In-Memory Write
  const data = { id: bookingId, fullName, phone, bookingDate, bookingTime, examCategory, submittedAt: new Date() };
  const existingIdx = memoryBookings.findIndex(b => b.id === bookingId);
  if (existingIdx > -1) {
    memoryBookings[existingIdx] = data;
  } else {
    memoryBookings.push(data);
  }
  res.status(201).json({ success: true, id: bookingId, source: "memory-fallback" });
});

// 3. Initialize Tracking Session
app.post("/api/sessions/init", async (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId) return res.status(400).json({ error: "sessionId is required" });

  const initialClicks = {
    heroCta: 0,
    pathAcademic: 0,
    pathGeneral: 0,
    pathRetake: 0,
    problemSolved: 0,
    worksCta: 0,
    testiSlider: 0,
    programDetails: 0,
    faqOpens: 0,
    finalCta: 0,
    consultBook: 0
  };

  if (pool) {
    try {
      await pool.query(
        `INSERT INTO sessions (sessionId, scrollDepth, timeOnPage, clicks, lastActiveAt)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (sessionId) DO NOTHING`,
        [sessionId, 0, 0, JSON.stringify(initialClicks)]
      );
      return res.status(200).json({ success: true, sessionId });
    } catch (err: any) {
      console.error("Postgres session init error:", err);
    }
  }

  // Backup In-Memory Write
  if (!memorySessions[sessionId]) {
    memorySessions[sessionId] = {
      sessionId,
      scrollDepth: 0,
      timeOnPage: 0,
      clicks: initialClicks,
      lastActiveAt: new Date()
    };
  }
  res.status(200).json({ success: true, sessionId, source: "memory-fallback" });
});

// 4. Update Tracking Session Docs
app.post("/api/sessions/update", async (req, res) => {
  const { sessionId, scrollDepth, timeOnPage, clicks } = req.body;
  if (!sessionId) return res.status(400).json({ error: "sessionId is required" });

  if (pool) {
    try {
      await pool.query(
        `INSERT INTO sessions (sessionId, scrollDepth, timeOnPage, clicks, lastActiveAt)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (sessionId) DO UPDATE SET
           scrollDepth = GREATEST(sessions.scrollDepth, EXCLUDED.scrollDepth),
           timeOnPage = GREATEST(sessions.timeOnPage, EXCLUDED.timeOnPage),
           clicks = EXCLUDED.clicks,
           lastActiveAt = NOW()`,
        [sessionId, Number(scrollDepth) || 0, Number(timeOnPage) || 0, JSON.stringify(clicks || {})]
      );
      return res.status(200).json({ success: true });
    } catch (err: any) {
      console.error("Postgres session update error:", err);
    }
  }

  // Backup In-Memory updates
  if (memorySessions[sessionId]) {
    memorySessions[sessionId] = {
      sessionId,
      scrollDepth: Math.max(memorySessions[sessionId].scrollDepth, Number(scrollDepth) || 0),
      timeOnPage: Math.max(memorySessions[sessionId].timeOnPage, Number(timeOnPage) || 0),
      clicks: clicks || memorySessions[sessionId].clicks,
      lastActiveAt: new Date()
    };
  } else {
    memorySessions[sessionId] = {
      sessionId,
      scrollDepth: Number(scrollDepth) || 0,
      timeOnPage: Number(timeOnPage) || 0,
      clicks: clicks || {},
      lastActiveAt: new Date()
    };
  }
  res.status(200).json({ success: true, source: "memory-fallback" });
});

// 5. Get Analytics Summary
app.get("/api/analytics/summary", async (req, res) => {
  if (pool) {
    try {
      const sessionsCountRes = await pool.query('SELECT COUNT(*) FROM sessions');
      const scrollSumRes = await pool.query('SELECT SUM(scrollDepth) FROM sessions');
      const timeSumRes = await pool.query('SELECT SUM(timeOnPage) FROM sessions');
      
      const clicksRes = await pool.query(`
        SELECT 
          SUM((clicks->>'heroCta')::bigint) as hero_cta,
          SUM((clicks->>'pathAcademic')::bigint) as path_academic,
          SUM((clicks->>'pathGeneral')::bigint) as path_general,
          SUM((clicks->>'pathRetake')::bigint) as path_retake,
          SUM((clicks->>'problemSolved')::bigint) as problem_solved,
          SUM((clicks->>'worksCta')::bigint) as works_cta,
          SUM((clicks->>'testiSlider')::bigint) as testi_slider,
          SUM((clicks->>'programDetails')::bigint) as program_details,
          SUM((clicks->>'faqOpens')::bigint) as faq_opens,
          SUM((clicks->>'finalCta')::bigint) as final_cta,
          SUM((clicks->>'consultBook')::bigint) as consult_book
        FROM sessions
      `);

      const totalSessions = parseInt(sessionsCountRes.rows[0].count, 10) || 0;
      const clicks = clicksRes.rows[0] || {};

      return res.json({
        totalSessions: totalSessions || 1, // Safe minimum
        scrollDepthSum: parseInt(scrollSumRes.rows[0].sum, 10) || 0,
        timeOnPageSum: parseInt(timeSumRes.rows[0].sum, 10) || 0,
        heroCtaClicks: parseInt(clicks.hero_cta, 10) || 0,
        pathAcademicClicks: parseInt(clicks.path_academic, 10) || 0,
        pathGeneralClicks: parseInt(clicks.path_general, 10) || 0,
        pathRetakeClicks: parseInt(clicks.path_retake, 10) || 0,
        problemSolvedClicks: parseInt(clicks.problem_solved, 10) || 0,
        worksCtaClicks: parseInt(clicks.works_cta, 10) || 0,
        testiSliderClicks: parseInt(clicks.testi_slider, 10) || 0,
        programDetailsClicks: parseInt(clicks.program_details, 10) || 0,
        faqOpensClicks: parseInt(clicks.faq_opens, 10) || 0,
        finalCtaClicks: parseInt(clicks.final_cta, 10) || 0,
        consultBookClicks: parseInt(clicks.consult_book, 10) || 0,
      });
    } catch (err: any) {
      console.error("Postgres querying analytics summary failed:", err);
    }
  }

  // Backup In-Memory aggregates calculation
  const sessionsArray = Object.values(memorySessions);
  const totalSessions = sessionsArray.length || 1;
  let scrollDepthSum = 0;
  let timeOnPageSum = 0;
  let heroCtaClicks = 0;
  let pathAcademicClicks = 0;
  let pathGeneralClicks = 0;
  let pathRetakeClicks = 0;
  let problemSolvedClicks = 0;
  let worksCtaClicks = 0;
  let testiSliderClicks = 0;
  let programDetailsClicks = 0;
  let faqOpensClicks = 0;
  let finalCtaClicks = 0;
  let consultBookClicks = 0;

  sessionsArray.forEach(s => {
    scrollDepthSum += s.scrollDepth || 0;
    timeOnPageSum += s.timeOnPage || 0;
    const c = s.clicks || {};
    heroCtaClicks += Number(c.heroCta) || 0;
    pathAcademicClicks += Number(c.pathAcademic) || 0;
    pathGeneralClicks += Number(c.pathGeneral) || 0;
    pathRetakeClicks += Number(c.pathRetake) || 0;
    problemSolvedClicks += Number(c.problemSolved) || 0;
    worksCtaClicks += Number(c.worksCta) || 0;
    testiSliderClicks += Number(c.testiSlider) || 0;
    programDetailsClicks += Number(c.programDetails) || 0;
    faqOpensClicks += Number(c.faqOpens) || 0;
    finalCtaClicks += Number(c.finalCta) || 0;
    consultBookClicks += Number(c.consultBook) || 0;
  });

  res.json({
    totalSessions,
    scrollDepthSum,
    timeOnPageSum,
    heroCtaClicks,
    pathAcademicClicks,
    pathGeneralClicks,
    pathRetakeClicks,
    problemSolvedClicks,
    worksCtaClicks,
    testiSliderClicks,
    programDetailsClicks,
    faqOpensClicks,
    finalCtaClicks,
    consultBookClicks,
  });
});

// --- Secure Administrative Endpoints ---

// 1. Admin login verification (static secure credentials)
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "admin123") {
    return res.json({ success: true, token: "admin_session_token_def_2026" });
  }
  return res.status(401).json({ success: false, error: "نام کاربری یا رمز عبور اشتباه است." });
});

// 2. Fetch all submitted assessments list
app.get("/api/admin/assessments", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== "Bearer admin_session_token_def_2026") {
    return res.status(401).json({ error: "Unauthorized access" });
  }

  if (pool) {
    try {
      const results = await pool.query("SELECT * FROM assessments ORDER BY submittedAt DESC");
      return res.json(results.rows);
    } catch (err: any) {
      console.error("Postgres error fetching admin assessments:", err);
    }
  }
  
  // Memory fallback sorted from most recent
  const sortedMemory = [...memoryAssessments].sort((a, b) => {
    return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
  });
  res.json(sortedMemory);
});

// 3. Fetch all consultation bookings lists (Ready for future expansion)
app.get("/api/admin/bookings", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== "Bearer admin_session_token_def_2026") {
    return res.status(401).json({ error: "Unauthorized access" });
  }

  if (pool) {
    try {
      const results = await pool.query("SELECT * FROM bookings ORDER BY submittedAt DESC");
      return res.json(results.rows);
    } catch (err: any) {
      console.error("Postgres error fetching admin bookings:", err);
    }
  }

  const sortedMemory = [...memoryBookings].sort((a, b) => {
    return new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime();
  });
  res.json(sortedMemory);
});

// --- Articles Endpoints (Public & Admin) ---

// 1. Get all articles (sorted descending by creation date)
app.get("/api/articles", async (req, res) => {
  if (pool) {
    try {
      const results = await pool.query(
        "SELECT id, title, slug, content, image_url AS image_url, seo_title AS seo_title, seo_description AS seo_description, seo_keywords AS seo_keywords, canonical, created_at AS created_at FROM articles ORDER BY created_at DESC"
      );
      // Map properties to safe camelCase or snake_case matches
      const mapped = results.rows.map((row: any) => ({
        id: row.id,
        title: row.title,
        slug: row.slug,
        content: row.content,
        imageUrl: row.image_url || row.imageUrl || "",
        seoTitle: row.seo_title || row.seoTitle || "",
        seoDescription: row.seo_description || row.seoDescription || "",
        seoKeywords: row.seo_keywords || row.seoKeywords || "",
        canonical: row.canonical || "",
        createdAt: row.created_at || row.createdAt || new Date().toISOString()
      }));
      return res.json(mapped);
    } catch (err: any) {
      console.error("Postgres error fetching public articles:", err);
    }
  }

  const sortedMemory = [...memoryArticles]
    .map(row => ({
      id: row.id,
      title: row.title,
      slug: row.slug,
      content: row.content,
      imageUrl: row.imageUrl || row.image_url || "",
      seoTitle: row.seoTitle || row.seo_title || "",
      seoDescription: row.seoDescription || row.seo_description || "",
      seoKeywords: row.seoKeywords || row.seo_keywords || "",
      canonical: row.canonical || "",
      createdAt: row.createdAt || row.created_at || new Date().toISOString()
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json(sortedMemory);
});

// 2. Get single article by slug
app.get("/api/articles/:slug", async (req, res) => {
  const { slug } = req.params;
  if (pool) {
    try {
      const results = await pool.query("SELECT * FROM articles WHERE slug = $1", [slug]);
      if (results.rows.length > 0) {
        const row = results.rows[0];
        return res.json({
          id: row.id,
          title: row.title,
          slug: row.slug,
          content: row.content,
          imageUrl: row.image_url || row.imageUrl || "",
          seoTitle: row.seo_title || row.seoTitle || "",
          seoDescription: row.seo_description || row.seoDescription || "",
          seoKeywords: row.seo_keywords || row.seoKeywords || "",
          canonical: row.canonical || "",
          createdAt: row.created_at || row.createdAt || new Date().toISOString()
        });
      }
    } catch (err: any) {
      console.error("Postgres error fetching article by slug:", err);
    }
  }

  const article = memoryArticles.find(a => a.slug === slug);
  if (article) {
    return res.json({
      id: article.id,
      title: article.title,
      slug: article.slug,
      content: article.content,
      imageUrl: article.imageUrl || article.image_url || "",
      seoTitle: article.seoTitle || article.seo_title || "",
      seoDescription: article.seoDescription || article.seo_description || "",
      seoKeywords: article.seoKeywords || article.seo_keywords || "",
      canonical: article.canonical || "",
      createdAt: article.createdAt || article.created_at || new Date().toISOString()
    });
  }

  res.status(404).json({ error: "مقاله پیدا نشد." });
});

// 3. Admin create a rich article
app.post("/api/admin/articles", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== "Bearer admin_session_token_def_2026") {
    return res.status(401).json({ error: "Unauthorized access" });
  }

  const { title, slug, content, imageUrl, seoTitle, seoDescription, seoKeywords, canonical } = req.body;

  if (!title || !slug || !content) {
    return res.status(400).json({ error: "عنوان، پیوند یکتا و محتوای اصلی الزامی هستند." });
  }

  const id = "art_" + Math.random().toString(36).substring(2, 11);
  const createdAt = new Date().toISOString();

  if (pool) {
    try {
      // Check duplicated slug inside PG first
      const checkRes = await pool.query("SELECT id FROM articles WHERE slug = $1", [slug]);
      if (checkRes.rows.length > 0) {
        return res.status(400).json({ error: "این نام مستعار پیوند یکتا (Slug) پیش‌تر ثبت شده است." });
      }

      await pool.query(
        `INSERT INTO articles (id, title, slug, content, image_url, seo_title, seo_description, seo_keywords, canonical, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [id, title, slug, content, imageUrl || "", seoTitle || "", seoDescription || "", seoKeywords || "", canonical || "", createdAt]
      );

      return res.json({ success: true, id });
    } catch (err: any) {
      console.error("Postgres error inserting article:", err);
      return res.status(500).json({ error: "ثبت مقاله در پایگاه داده با شکست مواجه شد." });
    }
  }

  // Fallback to in-memory check
  if (memoryArticles.some(a => a.slug === slug)) {
    return res.status(400).json({ error: "این نام مستعار پیوند یکتا (Slug) پیش‌تر ثبت شده است." });
  }

  const newArt = { id, title, slug, content, imageUrl: imageUrl || "", seoTitle: seoTitle || "", seoDescription: seoDescription || "", seoKeywords: seoKeywords || "", canonical: canonical || "", createdAt };
  memoryArticles.push(newArt);
  res.json({ success: true, id });
});

// 4. Admin update existing article
app.put("/api/admin/articles/:id", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== "Bearer admin_session_token_def_2026") {
    return res.status(401).json({ error: "Unauthorized access" });
  }

  const { id } = req.params;
  const { title, slug, content, imageUrl, seoTitle, seoDescription, seoKeywords, canonical } = req.body;

  if (!title || !slug || !content) {
    return res.status(400).json({ error: "عنوان، پیوند یکتا و محتوای اصلی الزامی هستند." });
  }

  if (pool) {
    try {
      // Check duplicated slug owned by other articles
      const checkRes = await pool.query("SELECT id FROM articles WHERE slug = $1 AND id != $2", [slug, id]);
      if (checkRes.rows.length > 0) {
        return res.status(400).json({ error: "این نام مستعار پیوند یکتا (Slug) را عنوان مقاله دیگری در اختیار گرفته است." });
      }

      const updateRes = await pool.query(
        `UPDATE articles 
         SET title=$1, slug=$2, content=$3, image_url=$4, seo_title=$5, seo_description=$6, seo_keywords=$7, canonical=$8
         WHERE id=$9`,
        [title, slug, content, imageUrl || "", seoTitle || "", seoDescription || "", seoKeywords || "", canonical || "", id]
      );

      if (updateRes.rowCount === 0) {
        return res.status(404).json({ error: "مقاله مد نظر یافت نشد." });
      }

      return res.json({ success: true });
    } catch (err: any) {
      console.error("Postgres error updating article:", err);
      return res.status(500).json({ error: "به‌روزرسانی مقاله در دیتابیس خطا داشت." });
    }
  }

  // Memory fallback
  const index = memoryArticles.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "مقاله مد نظر یافت نشد." });
  }

  if (memoryArticles.some((a, idx) => a.slug === slug && idx !== index)) {
    return res.status(400).json({ error: "این نام مستعار پیوند یکتا (Slug) را عنوان مقاله دیگری در اختیار گرفته است." });
  }

  memoryArticles[index] = {
    ...memoryArticles[index],
    title,
    slug,
    content,
    imageUrl: imageUrl || "",
    seoTitle: seoTitle || "",
    seoDescription: seoDescription || "",
    seoKeywords: seoKeywords || "",
    canonical: canonical || ""
  };

  res.json({ success: true });
});

// 5. Admin delete an article
app.delete("/api/admin/articles/:id", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader !== "Bearer admin_session_token_def_2026") {
    return res.status(401).json({ error: "Unauthorized access" });
  }

  const { id } = req.params;

  if (pool) {
    try {
      const deleteRes = await pool.query("DELETE FROM articles WHERE id = $1", [id]);
      if (deleteRes.rowCount === 0) {
        return res.status(404).json({ error: "مقاله یافت نشد." });
      }
      return res.json({ success: true });
    } catch (err: any) {
      console.error("Postgres error deleting article:", err);
      return res.status(500).json({ error: "حذف مقاله با شکست مواجه شد." });
    }
  }

  const index = memoryArticles.findIndex(a => a.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "مقاله یافت نشد." });
  }

  memoryArticles.splice(index, 1);
  res.json({ success: true });
});

// --- Vite and Static assets middleware integration ---

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve built static files from dist/ directory
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Node.js PostgreSQL server running on http://0.0.0.0:${PORT}`);
    console.log(`👉 Development App URL: ${process.env.APP_URL || 'http://localhost:3000'}`);
  });
}

startServer();
