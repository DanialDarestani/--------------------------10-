import React, { useState, useEffect } from 'react';
import { Lock, LogOut, FileText, PhoneCall, BarChart3, BookOpen, Award, Settings, Search, Eye, Copy, Calendar, User, RefreshCw, Sliders, Clock, Users, Target, CheckCircle2, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Assessment {
  id: string;
  fullname: string; // Postgres often returns lowercase column names depending on driver/query mapping
  fullname_camel?: string; // Fallback in case of camelCase mapping
  phone: string;
  currentlevel: string;
  examtype: string;
  targetscore: number;
  deadline: string;
  hoursperday: string;
  recommendedprogram: string;
  advice: string;
  submittedat: string;
}

interface Booking {
  id: string;
  fullname: string;
  phone: string;
  bookingdate: string;
  bookingtime: string;
  examcategory: string;
  submittedat: string;
}

interface AnalyticsSummary {
  totalSessions: number;
  scrollDepthSum: number;
  timeOnPageSum: number;
  heroCtaClicks: number;
  pathAcademicClicks: number;
  pathGeneralClicks: number;
  pathRetakeClicks: number;
  problemSolvedClicks: number;
  worksCtaClicks: number;
  testiSliderClicks: number;
  programDetailsClicks: number;
  faqOpensClicks: number;
  finalCtaClicks: number;
  consultBookClicks: number;
}

interface AdminArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  canonical?: string;
  createdAt: string;
}

interface AdminDashboardProps {
  onBack: () => void;
}

export default function AdminDashboard({ onBack }: AdminDashboardProps) {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loginLoading, setLoginLoading] = useState<boolean>(false);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<'assessments' | 'bookings' | 'analytics' | 'articles' | 'courses' | 'achievements' | 'settings'>('assessments');

  // Real-time backend data collections
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [adminArticles, setAdminArticles] = useState<AdminArticle[]>([]);

  // State values for rich article authoring
  const [editingArticle, setEditingArticle] = useState<AdminArticle | null>(null);
  const [isAddingArticle, setIsAddingArticle] = useState<boolean>(false);
  const [articleTitle, setArticleTitle] = useState<string>('');
  const [articleSlug, setArticleSlug] = useState<string>('');
  const [articleContent, setArticleContent] = useState<string>('');
  const [articleImageUrl, setArticleImageUrl] = useState<string>('');
  const [seoTitle, setSeoTitle] = useState<string>('');
  const [seoDescription, setSeoDescription] = useState<string>('');
  const [seoKeywords, setSeoKeywords] = useState<string>('');
  const [canonical, setCanonical] = useState<string>('');
  const [articleFormError, setArticleFormError] = useState<string>('');
  const [articleFormSaving, setArticleFormSaving] = useState<boolean>(false);

  // List processing, search queries & selection models
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isLoadingData, setIsLoadingData] = useState<boolean>(false);
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Load token from localStorage on initial mount
  useEffect(() => {
    const cachedToken = localStorage.getItem('ielts_admin_token');
    if (cachedToken === 'admin_session_token_def_2026') {
      setIsAuthenticated(true);
    }
  }, []);

  // Perform secure administrative login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('لطفاً نام کاربری و رمز عبور را وارد کنید.');
      return;
    }

    setLoginLoading(true);
    setError('');

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('ielts_admin_token', data.token);
        setIsAuthenticated(true);
      } else {
        const errData = await response.json();
        setError(errData.error || 'اطلاعات ورود نادرست است.');
      }
    } catch (err) {
      console.error(err);
      setError('خطا در برقراری ارتباط با سرور.');
    } finally {
      setLoginLoading(false);
    }
  };

  // Perform secure logout
  const handleLogout = () => {
    localStorage.removeItem('ielts_admin_token');
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  // Safe data fetcher wrapping admin bearer tokens
  const fetchDashboardData = async () => {
    const token = localStorage.getItem('ielts_admin_token');
    if (!token) return;

    setIsLoadingData(true);
    try {
      // 1. Fetch assessments
      const assessRes = await fetch('/api/admin/assessments', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (assessRes.ok) {
        const data = await assessRes.json();
        // Safe mapping to handle various Postgres or memory-fallback casing schemes
        const normalized: Assessment[] = data.map((item: any) => ({
          id: item.id || '',
          fullname: item.fullname || item.fullName || 'کاربر بدون نام',
          phone: item.phone || 'بدون شماره',
          currentlevel: item.currentlevel || item.currentLevel || 'نامشخص',
          examtype: item.examtype || item.examType || 'آکادمیک',
          targetscore: Number(item.targetscore) || Number(item.targetScore) || 0,
          deadline: item.deadline || 'نامشخص',
          hoursperday: item.hoursperday || item.hoursPerDay || 'نامشخص',
          recommendedprogram: item.recommendedprogram || item.recommendedProgram || 'بررسی نشده',
          advice: item.advice || 'مشاوره‌ای در دسترس نیست.',
          submittedat: item.submittedat || item.submittedAt || new Date().toISOString()
        }));
        setAssessments(normalized);
      }

      // 2. Fetch consultation bookings
      const bookingRes = await fetch('/api/admin/bookings', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (bookingRes.ok) {
        const data = await bookingRes.json();
        const normalizedBookings: Booking[] = data.map((item: any) => ({
          id: item.id || '',
          fullname: item.fullname || item.fullName || 'کاربر بدون نام',
          phone: item.phone || 'بدون شماره',
          bookingdate: item.bookingdate || item.bookingDate || 'نامشخص',
          bookingtime: item.bookingtime || item.bookingTime || 'نامشخص',
          examcategory: item.examcategory || item.examCategory || 'آیلتس',
          submittedat: item.submittedat || item.submittedAt || new Date().toISOString()
        }));
        setBookings(normalizedBookings);
      }

      // 3. Fetch analytics snapshot
      const analyticsRes = await fetch('/api/analytics/summary');
      if (analyticsRes.ok) {
        const data = await analyticsRes.json();
        setAnalytics(data);
      }

      // 4. Fetch articles
      const articlesRes = await fetch('/api/articles');
      if (articlesRes.ok) {
        const data = await articlesRes.json();
        setAdminArticles(data);
      }
    } catch (err) {
      console.error("Failed to synchronise dashboard data components:", err);
    } finally {
      setIsLoadingData(false);
    }
  };

  // Auto synchronise data on successful authentication or tab switch
  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated, activeTab]);

  // Handle temporary copy confirmation action
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // CMS Articles helpers and handlers
  const insertTag = (beforeVal: string, afterVal: string) => {
    const textarea = document.getElementById('article-content-textarea') as HTMLTextAreaElement;
    if (!textarea) return;
    
    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;
    const oldText = articleContent;
    
    const selectedText = oldText.substring(startPos, endPos);
    const newText = oldText.substring(0, startPos) + beforeVal + selectedText + afterVal + oldText.substring(endPos);
    
    setArticleContent(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(startPos + beforeVal.length, startPos + beforeVal.length + selectedText.length);
    }, 10);
  };

  const handleAutoGenerateSEO = () => {
    if (!articleTitle) {
      setArticleFormError('ابتدا عنوان کتبی مقاله را وارد کنید تا تگ‌های سئو استخراج شوند.');
      return;
    }

    // Generate slug: replace spaces with -, remove special chars but preserve persian
    const generatedSlug = articleTitle
      .trim()
      .toLowerCase()
      .replace(/[\s_]+/g, '-')
      .replace(/[^\u0600-\u06FFa-z0-9-]/g, '');
    
    setArticleSlug(generatedSlug);
    setSeoTitle(articleTitle + ' | آکادمی مربیگری آیلتس عرفان دهقان');

    // Create plain text summary from html content
    const plainText = articleContent.replace(/<[^>]*>/g, '').trim();
    const summary = plainText.length > 150 
      ? plainText.substring(0, 155) + '...' 
      : plainText || `توضیحات تخصصی و راهنمای طلایی بررسی ${articleTitle} توسط آکادمی آیلتس عرفان دهقان.`;
    setSeoDescription(summary);

    const words = articleTitle.split(/\s+/).filter(w => w.length > 3).slice(0, 4);
    const baseKws = ['آیلتس', 'آموزش آیلتس', 'مربیگری آیلتس', ...words];
    setSeoKeywords(baseKws.join(', '));
    setCanonical(`${window.location.origin}/articles/${generatedSlug}`);
  };

  const startEditArticle = (art: AdminArticle) => {
    setEditingArticle(art);
    setIsAddingArticle(false);
    setArticleTitle(art.title);
    setArticleSlug(art.slug);
    setArticleContent(art.content);
    setArticleImageUrl(art.imageUrl || '');
    setSeoTitle(art.seoTitle || '');
    setSeoDescription(art.seoDescription || '');
    setSeoKeywords(art.seoKeywords || '');
    setCanonical(art.canonical || '');
    setArticleFormError('');
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setArticleFormError('');
    setArticleFormSaving(true);

    if (!articleTitle.trim() || !articleSlug.trim() || !articleContent.trim()) {
      setArticleFormError('لطفاً عنوان مقاله، پیوند یکتا (Slug) و متن اصلی را وارد سازید.');
      setArticleFormSaving(false);
      return;
    }

    const token = localStorage.getItem('ielts_admin_token');
    const payload = {
      title: articleTitle,
      slug: articleSlug,
      content: articleContent,
      imageUrl: articleImageUrl,
      seoTitle,
      seoDescription,
      seoKeywords,
      canonical
    };

    try {
      const url = editingArticle 
        ? `/api/admin/articles/${editingArticle.id}` 
        : '/api/admin/articles';
      const method = editingArticle ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setArticleTitle('');
        setArticleSlug('');
        setArticleContent('');
        setArticleImageUrl('');
        setSeoTitle('');
        setSeoDescription('');
        setSeoKeywords('');
        setCanonical('');
        setEditingArticle(null);
        setIsAddingArticle(false);
        fetchDashboardData();
      } else {
        const errData = await response.json();
        setArticleFormError(errData.error || 'این پیوند یکتا (Slug) قبلاً ثبت شده یا داده‌ها نامعتبرند.');
      }
    } catch (err) {
      console.error(err);
      setArticleFormError('خطا در همگام‌سازی با وب‌سرور.');
    } finally {
      setArticleFormSaving(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!window.confirm('آیا از حذف دائم این مقاله مطمئن هستید؟')) return;

    const token = localStorage.getItem('ielts_admin_token');
    try {
      const response = await fetch(`/api/admin/articles/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchDashboardData();
      } else {
        const errData = await response.json();
        alert(errData.error || 'خطا در حذف این مقاله.');
      }
    } catch (err) {
      console.error(err);
      alert('خطا در برقراری ارتباط با وب‌سرور.');
    }
  };

  // Filter lists based on searchable user inputs
  const filteredAssessments = assessments.filter(a => 
    a.fullname.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.phone.includes(searchTerm)
  );

  const filteredBookings = bookings.filter(b => 
    b.fullname.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.phone.includes(searchTerm)
  );

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoStr;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-navy-dark text-slate-100 flex flex-col items-center justify-center p-4 font-sans selection:bg-champagne-gold selection:text-navy-dark" style={{ direction: 'rtl' }}>
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-navy-card rounded-2xl border border-champagne-gold/20 p-8 shadow-2xl space-y-6"
        >
          {/* Header branding */}
          <div className="text-center space-y-2">
            <div className="inline-flex p-3 rounded-full bg-champagne-gold/10 text-champagne-gold mb-2">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-xl font-black text-white">ورود به پنل مدیریت آکادمی</h1>
            <p className="text-xs text-gray-400 font-bold">بخش دسترسی به نتایج ارزیابی و رفتار داوطلبان</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5 text-right">
              <label className="text-xs text-gray-400 font-bold block">نام کاربری ادمین</label>
              <input 
                type="text"
                placeholder="admin"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full font-sans bg-navy-bg border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-champagne-gold focus:outline-none transition-colors text-right"
              />
            </div>

            <div className="space-y-1.5 text-right">
              <label className="text-xs text-gray-400 font-bold block">رمز عبور</label>
              <input 
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full font-sans bg-navy-bg border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-champagne-gold focus:outline-none transition-colors text-right"
              />
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-red-400 font-bold bg-red-400/10 p-3 rounded-lg text-right border border-red-400/20"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-champagne-gold text-navy-dark hover:bg-champagne-light transition-colors font-bold text-sm py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
            >
              {loginLoading ? 'در حال تایید...' : 'ورود امن به پنل'}
            </button>
          </form>

          {/* Back to main site */}
          <div className="text-center pt-2">
            <button 
              onClick={onBack}
              className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              بازگشت به آدرس اصلی سایت
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-dark text-slate-100 flex flex-col font-sans selection:bg-champagne-gold selection:text-navy-dark" style={{ direction: 'rtl' }}>
      
      {/* Admin header */}
      <header className="border-b border-champagne-gold/20 bg-navy-card/90 backdrop-blur-md sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3.5 max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-champagne-gold/10 text-champagne-gold rounded-lg hidden sm:block">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black text-white">پنل مدیریت عرفان دهقان</h1>
              <p className="text-[10px] text-champagne-gold font-bold">بخش مربیگری و نظارت بر کل سیستم</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDashboardData}
              disabled={isLoadingData}
              className="p-2 rounded-lg bg-navy-bg text-slate-300 hover:text-white border border-white/5 transition-colors cursor-pointer focus:outline-none"
              title="بروزرسانی اطلاعات"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingData ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onBack}
              className="text-xs bg-navy-bg border border-white/10 hover:border-white/20 text-slate-300 hover:text-white px-3 py-2 rounded-lg transition-colors cursor-pointer hidden sm:block"
            >
              مشاهده سایت اصلی
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 text-xs font-bold px-3 py-2 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 focus:outline-none"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        </div>
      </header>

      {/* Admin content body */}
      <div className="container mx-auto px-4 py-6 max-w-7xl flex-grow flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar tabs */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-2">
          <div className="bg-navy-card border border-white/5 rounded-xl p-3 flex flex-row lg:flex-col gap-1 overflow-x-auto whitespace-nowrap lg:whitespace-normal scrollbar-none">
            
            <button
              onClick={() => setActiveTab('assessments')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between gap-3 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'assessments' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 shrink-0" />
                <span>فرم‌های ارزیابی آنلاین</span>
              </div>
              {assessments.length > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold leading-none ${activeTab === 'assessments' ? 'bg-navy-dark text-champagne-gold' : 'bg-white/10 text-white'}`}>
                  {assessments.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between gap-3 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'bookings' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>درخواست‌های مشاوره</span>
              </div>
              {bookings.length > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold leading-none ${activeTab === 'bookings' ? 'bg-navy-dark text-champagne-gold' : 'bg-white/10 text-white'}`}>
                  {bookings.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center gap-2.5 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'analytics' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span>رفتار داوطلبان (آنالیتیکس)</span>
            </button>

            <button
              onClick={() => setActiveTab('articles')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between gap-2.5 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'articles' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 shrink-0" />
                <span>مدیریت مقالات و سئو</span>
              </div>
              {adminArticles.length > 0 && (
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono font-bold leading-none ${activeTab === 'articles' ? 'bg-navy-dark text-champagne-gold' : 'bg-white/10 text-white'}`}>
                  {adminArticles.length}
                </span>
              )}
            </button>

            <div className="h-0.5 max-h-px bg-white/5 my-1 hidden lg:block" />

            <button
              onClick={() => setActiveTab('courses')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between gap-2.5 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'courses' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-500 hover:text-gray-400 hover:bg-white/2 cursor-not-allowed'
              }`}
              disabled={true}
              title="به زودی در آپدیت بعدی"
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>مدیریت دوره‌ها و شهریه</span>
              </div>
              <span className="text-[8px] bg-white/5 text-gray-500 px-1.5 py-0.5 rounded">بزودی</span>
            </button>

            <button
              onClick={() => setActiveTab('achievements')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between gap-2.5 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'achievements' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-500 hover:text-gray-400 hover:bg-white/2 cursor-not-allowed'
              }`}
              disabled={true}
              title="به زودی در آپدیت بعدی"
            >
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 shrink-0" />
                <span>کارنامه‌ها و افتخارات</span>
              </div>
              <span className="text-[8px] bg-white/5 text-gray-500 px-1.5 py-0.5 rounded">بزودی</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-right px-4 py-3 rounded-lg flex items-center justify-between gap-2.5 font-semibold text-xs transition-all cursor-pointer focus:outline-none ${
                activeTab === 'settings' 
                  ? 'bg-champagne-gold text-navy-dark shadow-lg shadow-champagne-gold/15' 
                  : 'text-gray-500 hover:text-gray-400 hover:bg-white/2 cursor-not-allowed'
              }`}
              disabled={true}
              title="به زودی در آپدیت بعدی"
            >
              <div className="flex items-center gap-2.5">
                <Settings className="w-4 h-4 shrink-0" />
                <span>تنظیمات عمومی پنل</span>
              </div>
              <span className="text-[8px] bg-white/5 text-gray-500 px-1.5 py-0.5 rounded">بزودی</span>
            </button>

          </div>

          <div className="hidden lg:flex flex-col bg-navy-card/40 border border-white/5 rounded-xl p-4 gap-2 text-[10px] text-gray-500 font-bold leading-relaxed">
            <div className="flex items-center gap-2 text-champagne-gold">
              <Clock className="w-3.5 h-3.5" />
              <span>پروتکل امن ارتباطی</span>
            </div>
            <span>داده‌ها مستقیماً از دیتابیس PostgreSQL روی هاست شخصی شما بارگذاری می‌شود. تمام ارزیابی‌ها بلافاصله همگام‌سازی می‌گردند.</span>
          </div>
        </aside>

        {/* Dynamic content center panel */}
        <main className="flex-grow bg-navy-card border border-white/5 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col justify-between max-w-full">
          <div>
            
            {/* Action Bar per tab */}
            {(activeTab === 'assessments' || activeTab === 'bookings') && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/5 mb-6">
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">
                    {activeTab === 'assessments' ? 'فرم‌های دریافتی ارزیابی آنلاین' : 'درخواست‌های رزرو مشاوره مستقیم تلفنی'}
                  </h3>
                  <p className="text-[10px] text-gray-400 font-bold mt-1">آمار دریافتی از دیتابیس لوکال</p>
                </div>

                {/* Search */}
                <div className="w-full sm:w-64 relative">
                  <Search className="w-4 h-4 text-gray-500 absolute right-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="جستجو بر اساس نام یا شماره تلفن..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-navy-bg border border-white/10 rounded-xl pr-10 pl-4 py-2.5 text-xs text-right focus:border-champagne-gold focus:outline-none transition-colors font-sans"
                  />
                </div>
              </div>
            )}

            {/* Tab contents router */}
            
            {/* T1: ASSESSMENTS LIST */}
            {activeTab === 'assessments' && (
              <div className="space-y-4">
                {isLoadingData && assessments.length === 0 ? (
                  <div className="text-center py-12 text-xs text-gray-400 font-bold">در حال خواندن فرم‌های ارزیابی...</div>
                ) : filteredAssessments.length === 0 ? (
                  <div className="text-center py-12 text-xs text-gray-400 font-bold">هیچ فرم ارزیابی یافت نشد.</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredAssessments.map(item => (
                      <div 
                        key={item.id}
                        className="bg-navy-bg/50 border border-white/5 hover:border-champagne-gold/30 rounded-xl p-4 transition-all hover:shadow-lg flex flex-col justify-between gap-4 relative group"
                      >
                        <div className="space-y-3">
                          {/* Name and submit date */}
                          <div className="flex items-start justify-between gap-2 border-b border-white/5 pb-2">
                            <div>
                              <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5 text-champagne-gold" />
                                <span>{item.fullname}</span>
                              </h4>
                              <span className="text-[8.5px] text-gray-500 font-mono mt-0.5 block">{formatDate(item.submittedat)}</span>
                            </div>
                            <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${item.examtype === 'general' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
                              {item.examtype === 'general' ? 'جنرال' : 'آکادمیک'}
                            </span>
                          </div>

                          {/* Critical parameters Grid */}
                          <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-semibold leading-relaxed">
                            <div>
                              <span className="text-[9.5px] text-gray-500 block">شماره تلفن:</span>
                              <span dir="ltr" className="font-mono text-white select-all">{item.phone}</span>
                            </div>
                            <div>
                              <span className="text-[9.5px] text-gray-500 block">نمره فعلی:</span>
                              <span className="text-white">{item.currentlevel}</span>
                            </div>
                            <div>
                              <span className="text-[9.5px] text-gray-500 block">نمره هدف:</span>
                              <span className="text-white">باند {item.targetscore}</span>
                            </div>
                            <div>
                              <span className="text-[9.5px] text-gray-500 block">برنامه پیشنهادی:</span>
                              <span className="text-champagne-gold">{item.recommendedprogram}</span>
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2 border-t border-white/5 pt-3">
                          <button
                            onClick={() => setSelectedAssessment(item)}
                            className="flex-grow bg-white/5 hover:bg-champagne-gold hover:text-navy-dark transition-colors font-bold text-[10px] py-2 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>مشاهده کتبی و مشاوره سیستم</span>
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => copyToClipboard(item.phone, item.id)}
                            className="bg-navy-bg border border-white/10 hover:border-white/20 p-2 rounded-lg text-slate-300 hover:text-white transition-colors cursor-pointer focus:outline-none"
                            title="کپی شماره تلفن"
                          >
                            {copiedId === item.id ? (
                              <span className="text-[9.5px] text-emerald-400 font-bold px-1">کپی شد!</span>
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* T2: BOOKINGS LIST */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {isLoadingData && bookings.length === 0 ? (
                  <div className="text-center py-12 text-xs text-gray-400 font-bold">در حال بارگذاری درخواست‌های رزرو...</div>
                ) : filteredBookings.length === 0 ? (
                  <div className="text-center py-12 text-xs text-gray-400 font-bold">هیچ تقاضای مشاوره‌ای پیدا نشد.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs border-collapse font-sans min-w-[600px]">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400 text-[10.5px]">
                          <th className="pb-3 pr-2 font-bold">نام متقاضی</th>
                          <th className="pb-3 font-bold">شماره تماس</th>
                          <th className="pb-3 font-bold">روز رزرو شده</th>
                          <th className="pb-3 font-bold">ساعت انتخابی</th>
                          <th className="pb-3 font-bold">هدف/نوع آزمون</th>
                          <th className="pb-3 font-bold">تاریخ ثبت</th>
                          <th className="pb-3 pl-2 text-center font-bold">عملیات تماس</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {filteredBookings.map(item => (
                          <tr key={item.id} className="hover:bg-white/2 transition-colors">
                            <td className="py-3.5 pr-2 font-bold text-white">{item.fullname}</td>
                            <td className="py-3.5 font-mono select-all text-gray-300" dir="ltr">{item.phone}</td>
                            <td className="py-3.5 text-champagne-gold font-bold">{item.bookingdate}</td>
                            <td className="py-3.5 font-bold text-white">ساعت {item.bookingtime}</td>
                            <td className="py-3.5">
                              <span className="bg-white/5 border border-white/10 text-gray-300 px-2.5 py-0.5 rounded text-[10px]">
                                {item.examcategory}
                              </span>
                            </td>
                            <td className="py-3.5 text-gray-500 text-[9.5px] font-mono">{formatDate(item.submittedat)}</td>
                            <td className="py-3.5 pl-2 text-center">
                              <a
                                href={`tel:${item.phone}`}
                                className="inline-flex items-center gap-1 bg-champagne-gold/15 text-champagne-gold hover:bg-champagne-gold hover:text-navy-dark px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all"
                              >
                                <PhoneCall className="w-3 h-3" />
                                <span>برقراری تماس حاصل</span>
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* T3: ANALYTICS VISITATION SHOW */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-white text-base">آنالایزر رفتار داوطلبان (Real-Time HUD Insights)</h3>
                  <p className="text-[10px] text-gray-400 font-bold mt-1">اطلاعات زنده از کلیک‌ها و فعالیت کاربران روی بخش‌های مختلف سایت</p>
                </div>

                {!analytics ? (
                  <div className="text-center py-12 text-xs text-gray-400 font-bold">در حال دریافت داده‌های آماری...</div>
                ) : (
                  <div className="space-y-6">
                    {/* Upper cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-navy-bg p-4 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[10px] text-gray-500 font-bold block">تعداد جلسات بازدیدکنندگان (Sessions)</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-white font-mono">{analytics.totalSessions}</span>
                          <span className="text-emerald-400 text-[10px] font-bold">زنده</span>
                        </div>
                      </div>

                      <div className="bg-navy-bg p-4 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[10px] text-gray-500 font-bold block">میانگین عمق اسکرول صفحات</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-white font-mono">
                            {analytics.totalSessions > 0 ? Math.round(analytics.scrollDepthSum / analytics.totalSessions) : 0}%
                          </span>
                          <span className="text-gray-400 text-[10px]">% میانگین کل</span>
                        </div>
                      </div>

                      <div className="bg-navy-bg p-4 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[10px] text-gray-500 font-bold block">متوسط ماندگاری داوطلب (ثانیه)</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-black text-white font-mono">
                            {analytics.totalSessions > 0 ? Math.round(analytics.timeOnPageSum / analytics.totalSessions) : 0}
                          </span>
                          <span className="text-gray-400 text-[10px]">ثانیه در هر بازدید</span>
                        </div>
                      </div>
                    </div>

                    {/* Detailed Click map bar displays */}
                    <div className="bg-navy-bg p-5 rounded-2xl border border-white/5 space-y-4">
                      <h4 className="font-bold text-xs text-white border-r-2 border-champagne-gold pr-2">نقشه کلیک روی المان‌های اصلی سایت</h4>
                      
                      <div className="space-y-3.5 text-xs text-gray-300">
                        {/* 1. Hero calls */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-bold text-[10.5px]">
                            <span>دکمه شروع ارزیابی بالای صفحه (Hero Button)</span>
                            <span className="font-mono text-white font-black">{analytics.heroCtaClicks || 0} کلیک</span>
                          </div>
                          <div className="w-full bg-navy-dark h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-champagne-gold h-full" 
                              style={{ width: `${Math.min(100, (analytics.heroCtaClicks / Math.max(1, analytics.totalSessions)) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* 2. Path Academic */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-bold text-[10.5px]">
                            <span>کارت مربیگری آکادمیک (Academic Path)</span>
                            <span className="font-mono text-white font-black">{analytics.pathAcademicClicks || 0} کلیک</span>
                          </div>
                          <div className="w-full bg-navy-dark h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-amber-500 h-full" 
                              style={{ width: `${Math.min(100, (analytics.pathAcademicClicks / Math.max(1, analytics.totalSessions)) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* 3. Path General */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-bold text-[10.5px]">
                            <span>کارت مربیگری جنرال (General Path)</span>
                            <span className="font-mono text-white font-black">{analytics.pathGeneralClicks || 0} کلیک</span>
                          </div>
                          <div className="w-full bg-navy-dark h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-indigo-500 h-full" 
                              style={{ width: `${Math.min(100, (analytics.pathGeneralClicks / Math.max(1, analytics.totalSessions)) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* 4. Consultation Bookings */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-bold text-[10.5px]">
                            <span>دکمه درخواست مشاوره مستقیم تلفنی</span>
                            <span className="font-mono text-white font-black">{analytics.consultBookClicks || 0} کلیک</span>
                          </div>
                          <div className="w-full bg-navy-dark h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-emerald-500 h-full" 
                              style={{ width: `${Math.min(100, (analytics.consultBookClicks / Math.max(1, analytics.totalSessions)) * 100)}%` }}
                            />
                          </div>
                        </div>

                        {/* 5. FAQ opens */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between font-bold text-[10.5px]">
                            <span>باز کردن آکاردئون سوالات متداول (FAQ)</span>
                            <span className="font-mono text-white font-black">{analytics.faqOpensClicks || 0} بار</span>
                          </div>
                          <div className="w-full bg-navy-dark h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-rose-500 h-full" 
                              style={{ width: `${Math.min(100, (analytics.faqOpensClicks / Math.max(1, analytics.totalSessions)) * 100)}%` }}
                            />
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* T4: ARTICLES & SEO BLOG MANAGEMENT */}
            {activeTab === 'articles' && (
              <div className="space-y-6">
                
                {/* Switch between Form vs Table index view */}
                {!isAddingArticle && !editingArticle ? (
                  /* SUB-VIEW 1: ARTICLES DATABASE GRID/LIST */
                  <div className="space-y-5">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                      <div>
                        <h4 className="font-bold text-white text-sm">لیست کل مقالات دانشنامه آکادمی</h4>
                        <p className="text-[10px] text-gray-400 font-bold mt-0.5">افزودن مقاله با سئوی تخصصی دستی و اتوماتیک</p>
                      </div>
                      <button
                        onClick={() => {
                          setEditingArticle(null);
                          setIsAddingArticle(true);
                          setArticleTitle('');
                          setArticleSlug('');
                          setArticleContent('');
                          setArticleImageUrl('');
                          setSeoTitle('');
                          setSeoDescription('');
                          setSeoKeywords('');
                          setCanonical('');
                          setArticleFormError('');
                        }}
                        className="bg-champagne-gold text-navy-dark hover:bg-champagne-light transition-colors font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer focus:outline-none animate-none"
                      >
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>نوشتن مقاله جدید</span>
                      </button>
                    </div>

                    {adminArticles.length === 0 ? (
                      <div className="text-center py-12 text-xs text-gray-500 font-bold bg-navy-bg/30 rounded-xl border border-white/5">
                        <FileText className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                        <span>هنوز هیچ مقاله‌ای ثبت نکرده‌اید. دکمه نوشتن مقاله را بزنید!</span>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-right text-xs border-collapse min-w-[650px] font-sans">
                          <thead>
                            <tr className="border-b border-white/10 text-gray-400 text-[10px] uppercase">
                              <th className="pb-3 pr-2 font-bold text-right">پیش‌نمایش / کاور</th>
                              <th className="pb-3 font-bold text-right">عنوان مقاله</th>
                              <th className="pb-3 font-bold text-right">پیوند آدرس (Slug)</th>
                              <th className="pb-3 font-bold text-right">تاریخ ایجاد</th>
                              <th className="pb-3 font-bold text-right">وضعیت سئو</th>
                              <th className="pb-3 pl-2 text-center font-bold">عملیات مدیریت</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {adminArticles.map(art => (
                              <tr key={art.id} className="hover:bg-white/2 transition-colors">
                                <td className="py-3.5 pr-2">
                                  {art.imageUrl ? (
                                    <img 
                                      src={art.imageUrl} 
                                      alt={art.title} 
                                      className="w-12 h-8 rounded object-cover border border-white/10 bg-navy-bg" 
                                      referrerPolicy="no-referrer"
                                    />
                                  ) : (
                                    <div className="w-12 h-8 rounded bg-navy-bg/50 border border-white/5 flex items-center justify-center text-[10px] text-gray-600 font-black">No Cover</div>
                                  )}
                                </td>
                                <td className="py-3.5 font-bold text-white max-w-xs truncate">{art.title}</td>
                                <td className="py-3.5 font-mono text-gray-400 dir-ltr text-[10px] text-right">{art.slug}</td>
                                <td className="py-3.5 text-gray-500 text-[10px]">{formatDate(art.createdAt)}</td>
                                <td className="py-3.5">
                                  {art.seoTitle && art.seoDescription ? (
                                    <span className="text-[9.5px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold">فول سئو شده</span>
                                  ) : (
                                    <span className="text-[9.5px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-bold">ناقص</span>
                                  )}
                                </td>
                                <td className="py-3.5 pl-2 text-center space-x-1.5 space-x-reverse">
                                  <button
                                    onClick={() => startEditArticle(art)}
                                    className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer focus:outline-none"
                                  >
                                    ویرایش
                                  </button>
                                  <button
                                    onClick={() => handleDeleteArticle(art.id)}
                                    className="bg-red-500/10 hover:bg-red-600 hover:text-white border border-red-500/20 text-red-400 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer focus:outline-none"
                                  >
                                    حذف
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ) : (
                  
                  /* SUB-VIEW 2: EDITING / ADDING ARTICLE CMS FORM */
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/5 pb-4">
                      <div>
                        <h4 className="font-extrabold text-white text-sm">
                          {editingArticle ? `درحال ویرایش: ${editingArticle.title}` : 'تالیف مقاله جدید برای دانشنامه آیلتس'}
                        </h4>
                        <p className="text-[10px] text-gray-400 font-bold mt-0.5">تنظیم تگ‌های هدر متا، کلمات کلیدی، فایل‌های متنی و ساختار سئو</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticle(null);
                          setIsAddingArticle(false);
                          setArticleFormError('');
                        }}
                        className="bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors text-[10px] font-bold px-3 py-2 rounded-xl cursor-pointer"
                      >
                        لغو و بازگشت
                      </button>
                    </div>

                    {articleFormError && (
                      <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-xs font-semibold">
                        {articleFormError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
                      
                      {/* Left: Main details (Span 2) */}
                      <div className="lg:col-span-2 space-y-4">
                        
                        {/* Title Farsi */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-gray-400 font-bold block text-right">عنوان مقاله (فارسی):</label>
                          <input 
                            type="text"
                            required
                            placeholder="مثال: تکنیک‌های طلایی لیسنینگ آیلتس برای باند ۸"
                            value={articleTitle}
                            onChange={(e) => setArticleTitle(e.target.value)}
                            className="w-full bg-navy-bg border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-sans text-right"
                          />
                        </div>

                        {/* Image Cover and Slug Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-gray-400 font-bold block text-right">کاور تصویر (آدرس عکس):</label>
                            <input 
                              type="text"
                              placeholder="آدرس اینترنتی عکس کاور یا پس‌زمینه"
                              value={articleImageUrl}
                              onChange={(e) => setArticleImageUrl(e.target.value)}
                              className="w-full bg-navy-bg border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-mono"
                              dir="ltr"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex justify-between items-center">
                              <label className="text-[10px] text-gray-400 font-bold">پیوند آدرس (Slug):</label>
                              <button
                                type="button"
                                onClick={handleAutoGenerateSEO}
                                className="text-[9px] text-champagne-gold font-bold hover:underline cursor-pointer focus:outline-none"
                              >
                                استخراج خودکار سئو 
                              </button>
                            </div>
                            <input 
                              type="text"
                              required
                              placeholder="مثال: ielts-listening-guide-8"
                              value={articleSlug}
                              onChange={(e) => setArticleSlug(e.target.value)}
                              className="w-full bg-navy-bg border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-mono"
                              dir="ltr"
                            />
                          </div>
                        </div>

                        {/* Complete Tiny WYSIWYG Code block */}
                        <div className="space-y-1.5 text-right">
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-navy-bg border border-white/10 rounded-t-xl px-4 py-2.5">
                            <span className="text-[10px] text-gray-400 font-bold">متن اصلی مقاله (فرمت HTML):</span>
                            
                            {/* Toolbar buttons */}
                            <div className="flex flex-wrap items-center gap-1" dir="ltr">
                              <button 
                                type="button" 
                                onClick={() => insertTag('<strong>', '</strong>')}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded font-bold text-[10px] cursor-pointer"
                                title="ضخیم (Bold)"
                              >
                                Bold
                              </button>
                              <button 
                                type="button" 
                                onClick={() => insertTag('<em>', '</em>')}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded font-mono text-[10px] cursor-pointer"
                                title="کج (Italic)"
                              >
                                Italic
                              </button>
                              <button 
                                type="button" 
                                onClick={() => {
                                  const url = prompt('Enter website URL:', 'https://');
                                  if (url) insertTag(`<a href="${url}" target="_blank">`, '</a>');
                                }}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded text-[10px] cursor-pointer"
                                title="افزودن لینک (Link)"
                              >
                                Link
                              </button>
                              <button 
                                type="button" 
                                onClick={() => insertTag('<h2>', '</h2>')}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded text-[10px] cursor-pointer"
                              >
                                H2
                              </button>
                              <button 
                                type="button" 
                                onClick={() => insertTag('<h3>', '</h3>')}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded text-[10px] cursor-pointer"
                              >
                                H3
                              </button>
                              <button 
                                type="button" 
                                onClick={() => insertTag('<blockquote>', '</blockquote>')}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded text-[10px] cursor-pointer"
                                title="نقل قول"
                              >
                                Quote
                              </button>
                              <button 
                                type="button" 
                                onClick={() => insertTag('<ul>\n  <li>', '</li>\n</ul>')}
                                className="bg-white/5 hover:bg-champagne-gold hover:text-navy-dark text-slate-300 px-2 py-1 rounded text-[10px] cursor-pointer"
                                title="لیست نقطه‌ای"
                              >
                                List
                              </button>
                            </div>
                          </div>

                          <textarea
                            id="article-content-textarea"
                            required
                            rows={12}
                            placeholder="متن مقاله را به همراه تگ‌های HTML در اینجا وارد کنید یا با نوار به شکل بالا بولد کنید..."
                            value={articleContent}
                            onChange={(e) => setArticleContent(e.target.value)}
                            className="w-full bg-navy-bg/60 border-x border-b border-white/10 rounded-b-xl px-4 py-3 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-sans leading-relaxed text-right"
                          />
                        </div>

                        {/* Dual pane visual live renderer to fulfill (یک ادیتور کامل به همراه پیش نمایش) */}
                        <div className="bg-navy-bg/30 p-5 rounded-xl border border-white/5 space-y-2 text-right">
                          <span className="text-[10px] text-champagne-gold font-bold flex items-center gap-1 justify-end">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>پیش‌نمایش زنده موتور چیدمان متن مقاله:</span>
                          </span>
                          <div 
                            className="prose prose-invert max-w-none text-gray-300 text-xs font-semibold leading-relaxed p-4 bg-navy-bg/90 rounded-lg border border-white/5 max-h-64 overflow-y-auto space-y-3 text-right"
                            style={{ direction: 'rtl' }}
                            dangerouslySetInnerHTML={{ __html: articleContent || '<p className="text-gray-500 italic">برای مشاهده پیش‌نمایش در این کادر، متنی در پاراگراف بالا بنویسید...</p>' }}
                          />
                        </div>

                      </div>

                      {/* Right: Manual SEO settings & score */}
                      <div className="space-y-4 text-right">
                        
                        {/* Box 1: SEO Tag editors */}
                        <div className="bg-navy-bg/50 border border-white/5 p-5 rounded-2xl space-y-4">
                          <h5 className="font-bold text-white text-xs border-r-2 border-champagne-gold pr-1.5 text-right">تنظیمات دستی سئو (Search Engine Meta)</h5>
                          
                          <div className="space-y-1.5">
                            <label className="text-[9.5px] text-gray-400 font-bold block text-right">متا تایتل گوگل (SEO Title):</label>
                            <input 
                              type="text"
                              placeholder="عنوان مرورگر در نتایج گوگل"
                              value={seoTitle}
                              onChange={(e) => setSeoTitle(e.target.value)}
                              className="w-full bg-navy-bg border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-sans text-right"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[9.5px] text-gray-400 font-bold block text-right">متا دیسکریپشن (SEO Description - تا ۱۶۰ کاراکتر):</label>
                            <textarea 
                              rows={3}
                              placeholder="خلاصه دوخطی جذاب برای نتایج جستجوی گوگل..."
                              value={seoDescription}
                              onChange={(e) => setSeoDescription(e.target.value)}
                              className="w-full bg-navy-bg border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-sans font-medium text-right"
                            />
                            <div className="text-[8.5px] text-left font-mono text-gray-500">تعداد حروف: {seoDescription.length} کاراکتر</div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[9.5px] text-gray-400 font-bold block text-right">کلمات کلیدی سئو (جدا شده با کاما ,):</label>
                            <input 
                              type="text"
                              placeholder="رایتینگ آیلتس, آزمون آیلتس, نمره ۷ آیلتس"
                              value={seoKeywords}
                              onChange={(e) => setSeoKeywords(e.target.value)}
                              className="w-full bg-navy-bg border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-sans text-right"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[9.5px] text-gray-400 font-bold block text-right text-right">آدرس معتبر کنونیکال (Canonical Link):</label>
                            <input 
                              type="text"
                              placeholder="https://yourdomain.com/articles/slug-name"
                              value={canonical}
                              onChange={(e) => setCanonical(e.target.value)}
                              className="w-full bg-navy-bg border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-champagne-gold focus:outline-none transition-colors font-mono"
                              dir="ltr"
                            />
                          </div>
                        </div>

                        {/* Box 2: SEO Checklist scorer */}
                        <div className="bg-navy-bg/30 border border-white/5 p-4 rounded-xl space-y-3 text-[10.5px]">
                          <span className="font-extrabold text-white text-xs text-right block">چک‌لیست طلایی سنجش آنلاین سئو مقاله</span>
                          
                          <div className="space-y-2 font-bold text-gray-400 text-right" dir="rtl">
                            <div className="flex items-center gap-2">
                              <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] ${articleTitle.length >= 20 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-gray-500'}`}>
                                {articleTitle.length >= 20 ? '✓' : '✖'}
                              </span>
                              <span>عنوان بالای بیست کاراکتر است</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] ${articleContent.length >= 500 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-gray-500'}`}>
                                {articleContent.length >= 500 ? '✓' : '✖'}
                              </span>
                              <span>طول بدنه مناسب خواننده است ({articleContent.length} کاراکتر)</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] ${seoDescription.length >= 80 && seoDescription.length <= 165 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-gray-400'}`}>
                                {seoDescription.length >= 80 && seoDescription.length <= 165 ? '✓' : '✖'}
                              </span>
                              <span>توضیحات بین ۸۰ تا ۱۶۵ حرف است ({seoDescription.length} حرف)</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] ${articleImageUrl ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-gray-500'}`}>
                                {articleImageUrl ? '✓' : '✖'}
                              </span>
                              <span>تصویر کاور برای گوگل تنظیم شده</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[9px] ${canonical ? 'bg-emerald-500/10 text-emerald-400' : 'bg-white/5 text-gray-500'}`}>
                                {canonical ? '✓' : '✖'}
                              </span>
                              <span>تگ مرجع کنونیکال (Canonical Link) پر شده</span>
                            </div>
                          </div>
                        </div>

                        {/* Submit Action Button banner */}
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={handleSaveArticle}
                            disabled={articleFormSaving}
                            className="bg-champagne-gold text-navy-dark hover:bg-champagne-light disabled:bg-champagne-gold/50 transition-colors w-full font-black text-xs py-3 rounded-xl cursor-pointer shadow-lg shadow-champagne-gold/10"
                          >
                            {articleFormSaving ? 'در حال همگام‌سازی ذخیره‌ساز...' : 'انتشار نهایی و بهینه‌سازی سئو'}
                          </button>
                        </div>

                      </div>

                    </div>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Optional bottom branding */}
          <div className="border-t border-white/5 pt-4 text-center text-[10.5px] text-gray-500 font-bold mt-8">
            &copy; {new Date().getFullYear()} پنل اختصاصی آکادمی مربیگری آیلتس عرفان دهقان
          </div>
        </main>
      </div>

      {/* Luxury detailed assessment drawer modal */}
      <AnimatePresence>
        {selectedAssessment && (
          <div className="fixed inset-0 z-50 bg-navy-dark/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" style={{ direction: 'rtl' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-navy-card border border-champagne-gold/30 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative space-y-5"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedAssessment(null)}
                className="p-1 px-2 hover:bg-white/15 text-slate-400 hover:text-white rounded-lg absolute left-4 top-4 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-champagne-gold pb-1.5 border-b border-white/10">
                <FileText className="w-5 h-5" />
                <h3 className="font-black text-sm text-white">جزئیات کامل ارزیابی و مشاوره سیستم</h3>
              </div>

              {/* Grid content */}
              <div className="space-y-4 text-xs text-gray-300">
                <div className="grid grid-cols-2 gap-4 bg-navy-bg/50 p-4 rounded-xl border border-white/5 font-semibold">
                  <div>
                    <span className="text-gray-500 text-[10px] block">نام متقاضی:</span>
                    <span className="text-white font-bold">{selectedAssessment.fullname}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">شماره تلفن:</span>
                    <span className="text-champagne-gold font-mono tracking-wider font-bold" dir="ltr">{selectedAssessment.phone}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">هدف و نوع آزمون:</span>
                    <span>آیلتس {selectedAssessment.examtype === 'general' ? 'جنرال' : 'آکادمیک'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">مدت آمادگی روزانه:</span>
                    <span>{selectedAssessment.hoursperday} در روز</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">مهلت آماده سازی:</span>
                    <span>{selectedAssessment.deadline}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] block">امادگی فعلی و نمره هدف:</span>
                    <span>{selectedAssessment.currentlevel} ← باند {selectedAssessment.targetscore}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>برنامه مربیگری کاندید شده:</span>
                  </h4>
                  <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl p-3 font-bold text-center">
                    {selectedAssessment.recommendedprogram}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-xs text-white">توصیه‌های هوشمند سیستم ارزیابی:</h4>
                  <div className="bg-navy-bg p-4 rounded-xl text-justify border border-white/5 leading-relaxed font-semibold max-h-48 overflow-y-auto">
                    {selectedAssessment.advice}
                  </div>
                </div>
              </div>

              {/* Footer action buttons */}
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <a 
                  href={`tel:${selectedAssessment.phone}`}
                  className="flex-grow bg-champagne-gold hover:bg-champagne-light text-navy-dark font-black text-center py-2.5 rounded-lg text-xs transition-all cursor-pointer"
                >
                  تماس تلفنی با متقاضی
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedAssessment(null)}
                  className="bg-white/5 hover:bg-white/10 text-white font-bold px-4 py-2.5 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  بستن پنجره
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
