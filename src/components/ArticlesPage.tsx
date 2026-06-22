import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ArrowRight, Search, BookOpen, ChevronRight, Image as ImageIcon, Tag, Globe, Sparkles, Phone, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface Article {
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

interface ArticlesPageProps {
  onBackToHome: () => void;
  onOpenAssessment: () => void;
  onOpenBooking: () => void;
  initialActiveSlug?: string | null;
}

export default function ArticlesPage({ onBackToHome, onOpenAssessment, onOpenBooking, initialActiveSlug }: ArticlesPageProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeSlug, setActiveSlug] = useState<string | null>(initialActiveSlug || null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Sync with window path changes for SEO/deep-linking
  useEffect(() => {
    const checkSlugFromPath = () => {
      const path = window.location.pathname;
      if (path.startsWith('/articles/')) {
        const slug = path.substring('/articles/'.length);
        if (slug) {
          setActiveSlug(slug);
        } else {
          setActiveSlug(null);
          setSelectedArticle(null);
        }
      } else {
        setActiveSlug(null);
        setSelectedArticle(null);
      }
    };

    checkSlugFromPath();
    window.addEventListener('popstate', checkSlugFromPath);
    return () => window.removeEventListener('popstate', checkSlugFromPath);
  }, []);

  // Fetch articles from base server
  useEffect(() => {
    const loadArticles = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/articles');
        if (res.ok) {
          const data = await res.json();
          setArticles(data);
          
          // Seed initial fallback articles if DB has zero articles
          if (data.length === 0) {
            const seedArticles: Article[] = [
              {
                id: 'seed-1',
                title: 'چگونه در رایتینگ آیلتس باند ۷.۵ یا بالاتر کسب کنیم؟',
                slug: 'ielts-writing-band-7-guide',
                content: `<h2>استراتژی‌های کلیدی کسب نمره عالی در رایتینگ آیلتس</h2>
<p>مهارت رایتینگ برای بسیاری از داوطلبان آیلتس به عنوان چالش‌برانگیزترین مانع شناخته می‌شود. بسیاری بعد از بارها شرکت کردن در آزمون در نمره ۶.۵ قفل می‌شوند. در این راهنمای جامع به عارضه‌یابی و معرفی متدهایی می‌پردازیم که نمره رایتینگ شما را متحول می‌کند.</p>

<h3>۱. فهم دقیق ابعاد ارزیابی (Task Achievement)</h3>
<p>شما باید بدانید که مصحح آیلتس دقیقاً بر اساس ۴ پارامتر زیر به شما نمره می‌دهد:</p>
<ul>
  <li><strong>دستیابی به هدف تسک (Task Achievement / Response):</strong> آیا دقیقاً به تمامی بخش‌های سوال پاسخ داده‌اید؟</li>
  <li><strong>انسجام و پیوستگی (Coherence and Cohesion):</strong> آیا پاراگراف‌ها توالی منطقی دارند؟ از کلمات ربط دهنده به صورت نامحسوس استفاده کرده‌اید؟</li>
  <li><strong>دامنه واژگان (Lexical Resource):</strong> تنوع کلمات موازی و ترکیب‌های طبیعی (Collocations) شما چقدر است؟</li>
  <li><strong>صحت و تنوع گرامری (Grammatical Range and Accuracy):</strong> آیا جملات مرکب و پیچیده فاقد خطاهای پایه نوشته‌اید؟</li>
</ul>

<h3>۲. تفاوت اساسی رایتینگ آکادمیک و جنرال در تسک ۱</h3>
<p>داوطلبان آکادمیک باید گزارش‌های تحلیلی، دقیق، آماری و فاقد نظر شخصی بنویسند. نمودارها و جداول نیازمند مقایسه فاکتورهای کلیدی هستند. در طرف مقابل، داوطلبان جنرال یک نامه رسمی، نیمه‌رسمی یا مکتوب دوستانه می‌نویسند که رعایت لحن مناسب (Tone) اساسی‌ترین راز نمره‌آوری آن است.</p>

<h3>۳. ساختار استاندارد طلایی پاسخ‌دهی</h3>
<ul>
  <li><strong>مقدمه (Introduction):</strong> بازگردانی صورت سوال به زبان خودتان (Paraphrasing).</li>
  <li><strong>بررسی اجمالی (Overview):</strong> ارائه مهم‌ترین گرایش‌ها یا نکات کلیدی بدون ارائه جزئیات عدد و رقم (الزامی‌ترین بخش نمره ۷ به بالا).</li>
  <li><strong>پاراگراف‌های جزئیات (Details Paragraphs):</strong> مقایسه داده‌ها به همراه ذکر دقیق نمونه‌ها و تکیه بر اطلاعات آماری.</li>
</ul>

<blockquote>رعایت تکنیک‌های گره‌گشایی و فیدبک اختصاصی صوتی یکی از سریع‌ترین راه‌های رها شدن از باتلاق نمره ۶.۵ رایتینگ است.</blockquote>`,
                imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
                seoTitle: 'راهنمای طلایی کسب نمره ۷.۵ در رایتینگ آیلتس - عرفان دهقان',
                seoDescription: 'راهکارهای علمی و گام‌به‌گام برای افزایش نمره رایتینگ آیلتس آکادمیک و جنرال با تکیه بر معیارهای چهارگانه ارزیابی جزیی.',
                seoKeywords: 'رایتینگ آیلتس, نمره ۷ رایتینگ, تقویت رایتینگ آیلتس, آزمون آیلتس',
                canonical: 'https://ielts.erfandehghan.com/articles/ielts-writing-band-7-guide',
                createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
              },
              {
                id: 'seed-2',
                title: 'تکنیک‌های طلایی لیسنینگ آیلتس برای عبور از نمره ۸',
                slug: 'ielts-listening-band-8-techniques',
                content: `<h2>چگونه غول لیسنینگ آیلتس را مهار کنیم؟</h2>
<p>کسب نمره بالا در لیسنینگ نمره‌آورترین برگ برنده شما در محاسبه میانگین کل (Overall Band Score) خواهد بود. بسیاری از داوطلبان به دلیل عدم تسلط بر الگوهای دام (Distractors) نمره‌های زیادی را از دست می‌دهند.</p>

<h3>۱. شناخت کامل انواع دام صوتی</h3>
<p>طراحان سوالات آیلتس عادت دارند اطلاعاتی را در ابتدا بیان کرده و بلافاصله با کلماتی همانند But، Actually یا However آن را اصلاح و تغییر دهند. گوش دادن فعال و هوشیاری نسبت به این تله‌ها از ملزومات نمره ۸ لیسنینگ است.</p>

<h3>۲. هم‌معنی‌ها و لغات موازی (Synonyms)</h3>
<p>هیچ‌گاه عین کلمات صورت سوال را در فایل صوتی نخواهید شنید. کلمات کلیدی همواره قبل و حین مکالمه پارافریز می‌شوند. بنابراین توانایی ذهن شما در همگام‌سازی لحظه‌ای مترادف‌ها تعیین‌کننده نهایی برنده بازی خواهد بود.</p>

<h3>۳. نگارش صحیح املای انگلیسی</h3>
<p>بسیاری از داوطلبان پاسخ درست را تشخیص می‌دهند اما به دلیل ننوشتن حرف بی‌صدا، اشتباه در علائم جمع و فرد یا نادیده گرفتن دستورالعمل پاسخ‌دهی (مثلا NO MORE THAN TWO WORDS) کل نمره آن بخش را به راحتی از دست می‌دهند.</p>`,
                imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
                seoTitle: 'تکنیک‌های تقویت لیسنینگ آیلتس نمره ۸ - آکادمی مربیگری',
                seoDescription: 'یادگیری الگوهای فریب‌دهنده در فایل صوتی و ارتقای متمرکز لیسنینگ برای کسب نمره حداکثری در آزمون آیلتس.',
                seoKeywords: 'لیسنینگ آیلتس, تقویت اسپلینگ آیلتس, دام لیسنینگ آیلتس',
                canonical: 'https://ielts.erfandehghan.com/articles/ielts-listening-band-8-techniques',
                createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
              }
            ];
            setArticles(seedArticles);
          }
        }
      } catch (e) {
        console.error('Error fetching articles list:', e);
      } finally {
        setLoading(false);
      }
    };
    loadArticles();
  }, []);

  // Update dynamic document headers and SEO when an active article changes
  useEffect(() => {
    if (articles.length === 0) return;

    if (activeSlug) {
      const art = articles.find(a => a.slug === activeSlug);
      if (art) {
        setSelectedArticle(art);
        document.title = art.seoTitle || `${art.title} | آکادمی آی لیتس عرفان دهقان`;
        
        // Dynamically insert or update meta headers
        updateMetaTag('description', art.seoDescription || art.title);
        updateMetaTag('keywords', art.seoKeywords || 'آیلتس, آموزش آیلتس, مربیگری آیلتس');
        updateCanonicalLink(art.canonical || `${window.location.origin}/articles/${art.slug}`);
      } else {
        setSelectedArticle(null);
        document.title = 'مقاله یافت نشد | دانشنامه عرفان دهقان';
      }
    } else {
      setSelectedArticle(null);
      document.title = 'دانشنامه و مقالات تخصصی آیلتس | عرفان دهقان';
      updateMetaTag('description', 'منتخب جدیدترین مقالات مربیگری آیلتس، رایتینگ، اسپیکینگ و متدهای طلایی موفقیت در آزمون بین‌المللی آیلتس.');
      updateMetaTag('keywords', 'مقالات آیلتس, آموزش رایتینگ آیلتس, تمرین اسپیکینگ آیلتس, لیسنینگ');
      updateCanonicalLink(`${window.location.origin}/articles`);
    }
  }, [activeSlug, articles]);

  const updateMetaTag = (name: string, content: string) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const updateCanonicalLink = (url: string) => {
    let el = document.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.setAttribute('rel', 'canonical');
      document.head.appendChild(el);
    }
    el.setAttribute('href', url);
  };

  const navigateToArticle = (slug: string) => {
    window.history.pushState({}, '', `/articles/${slug}`);
    setActiveSlug(slug);
  };

  const navigateToArticlesIndex = () => {
    window.history.pushState({}, '', `/articles`);
    setActiveSlug(null);
    setSelectedArticle(null);
  };

  const filteredArticles = articles.filter(art => 
    art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    art.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return isoStr;
    }
  };

  // Estimate reading time from HTML content lengths
  const getReadTime = (htmlContent: string) => {
    const text = htmlContent.replace(/<[^>]*>/g, '');
    const wordCount = text.length;
    const minutes = Math.max(2, Math.ceil(wordCount / 400));
    return `${minutes} دقیقه`;
  };

  return (
    <div className="bg-navy-dark min-h-screen text-slate-100 flex flex-col justify-between" style={{ direction: 'rtl' }}>
      
      {/* Header section back-pane */}
      <section className="relative overflow-hidden pt-12 pb-10 border-b border-champagne-gold/10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-champagne-gold/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 max-w-5xl">
          <button 
            onClick={selectedArticle ? navigateToArticlesIndex : onBackToHome}
            className="inline-flex items-center gap-2 text-xs text-champagne-gold hover:text-champagne-light mb-6 transition-all border border-champagne-gold/20 hover:border-champagne-gold px-3 py-1.5 rounded-lg bg-navy-card/40 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{selectedArticle ? 'بازگشت به مقالات' : 'بازگشت به صفحه اصلی'}</span>
          </button>

          {!selectedArticle ? (
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs text-champagne-gold font-bold bg-champagne-gold/15 border border-champagne-gold/10 px-3 py-1 rounded-full uppercase tracking-wider font-sans">
                <Sparkles className="w-3.5 h-3.5" />
                <span>دانشنامه و وبلاگ تخصص مربیگری</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight font-sans">
                دانشنامه یادگیری و <span className="text-champagne-gold">موفقیت در آیلتس</span>
              </h1>
              <p className="text-sm text-gray-400 font-medium leading-relaxed font-sans text-justify">
                جدیدترین تحلیل‌ها، استراتژی‌های گام‌به‌گام رایتینگ، پاسخ به تسک‌های پر تکرار و راهکارهای مربیگری حرفه‌ای برای عبور مطمئن از نمره ۷ آیلتس جنرال و آکادمیک.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-gray-400 font-bold">
                <span>مقالات آموزشی</span>
                <ChevronRight className="w-3 h-3 text-gray-600" />
                <span className="text-champagne-gold max-w-xs truncate">{selectedArticle.title}</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-black text-white leading-tight font-sans">
                {selectedArticle.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 mt-2">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-champagne-gold" />
                  <span>{formatDate(selectedArticle.createdAt)}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-champagne-gold" />
                  <span>زمان مطالعه: {getReadTime(selectedArticle.content)}</span>
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Body Grid */}
      <section className="container mx-auto px-4 py-8 max-w-5xl flex-grow gap-8">
        
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-champagne-gold border-t-transparent rounded-full mb-3" />
            <p className="text-xs text-gray-400 font-bold">در حال بارگزاری مقالات تخصصی آکادمی...</p>
          </div>
        ) : !selectedArticle ? (
          
          /* VIEW 1: LANDING LIST OF ARTICLES */
          <div className="space-y-8">
            {/* Search Box */}
            <div className="max-w-md bg-navy-card/80 p-3 rounded-2xl border border-white/5 flex items-center gap-2">
              <Search className="w-5 h-5 text-gray-500 shrink-0 mr-1" />
              <input 
                type="text"
                placeholder="عنوان مقاله یا مبحث مد نظر خود را جستجو کنید..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-none text-xs leading-relaxed focus:outline-none focus:ring-0 text-white placeholder-slate-500"
              />
            </div>

            {filteredArticles.length === 0 ? (
              <div className="text-center py-12 bg-navy-card/30 rounded-2xl border border-white/5">
                <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-gray-500 font-bold">هیچ مقاله‌ای مطابق با کلیدواژه جستجوی شما یافت نشد.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map(art => {
                  // Extract first plain paragraph fragment
                  const tempDiv = document.createElement('div');
                  tempDiv.innerHTML = art.content;
                  const plainText = tempDiv.textContent || tempDiv.innerText || '';
                  const excerpt = plainText.length > 140 ? plainText.substring(0, 140) + '...' : plainText;

                  return (
                    <div 
                      key={art.id}
                      onClick={() => navigateToArticle(art.slug)}
                      className="bg-navy-card hover:bg-navy-card/85 rounded-2xl overflow-hidden border border-white/5 hover:border-champagne-gold/25 transition-all duration-300 hover:shadow-xl hover:shadow-champagne-gold/5 flex flex-col justify-between group cursor-pointer"
                    >
                      <div>
                        {/* Article head banner */}
                        <div className="h-44 w-full relative bg-navy-bg overflow-hidden border-b border-white/5">
                          {art.imageUrl ? (
                            <img 
                              src={art.imageUrl} 
                              alt={art.title} 
                              className="w-full h-full object-cover group-hover:scale-105 duration-500"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 gap-2 bg-gradient-to-br from-navy-card to-navy-bg">
                              <ImageIcon className="w-10 h-10 text-champagne-gold/30" />
                              <span className="text-[10px] font-bold text-gray-500">IELTS Academy Cover</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy-card/90 to-transparent" />
                        </div>

                        {/* Article content info */}
                        <div className="p-5 space-y-3">
                          <div className="flex items-center gap-3 text-[10px] text-gray-500 font-bold">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              <span>{formatDate(art.createdAt)}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{getReadTime(art.content)}</span>
                            </span>
                          </div>

                          <h2 className="text-base font-bold text-white group-hover:text-champagne-gold transition-colors leading-snug">
                            {art.title}
                          </h2>
                          <p className="text-xs text-gray-400 font-medium leading-relaxed text-justify line-clamp-3">
                            {excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Footer card click */}
                      <div className="p-5 pt-0 flex justify-end">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-champagne-gold group-hover:text-champagne-light transition-colors">
                          <span>مطالعه مقاله</span>
                          <ArrowRight className="w-3.5 h-3.5 scale-x-[-1]" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        ) : (
          
          /* VIEW 2: SINGLE ARTICLE DETAIL VIEW */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Main Article content */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Optional Main image inside detail */}
              {selectedArticle.imageUrl && (
                <div className="w-full rounded-2xl overflow-hidden h-64 md:h-80 relative shadow-lg border border-white/5 bg-navy-bg">
                  <img 
                    src={selectedArticle.imageUrl} 
                    alt={selectedArticle.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 to-transparent" />
                </div>
              )}

              {/* Rich Content element */}
              <div 
                className="prose prose-invert prose-emerald max-w-none text-gray-300 leading-relaxed text-justify space-y-4 text-sm font-medium border-b border-white/5 pb-8
                  prose-headings:text-white prose-headings:font-black prose-headings:font-sans prose-headings:mt-6 prose-headings:mb-2
                  prose-h2:text-lg prose-h2:border-r-2 prose-h2:border-champagne-gold prose-h2:pr-2
                  prose-h3:text-sm prose-h3:text-champagne-light
                  prose-ul:list-disc prose-ul:mr-5 prose-ul:space-y-1.5
                  prose-ol:list-decimal prose-ol:mr-5 prose-ol:space-y-1.5
                  prose-strong:text-white
                  prose-blockquote:border-r-4 prose-blockquote:border-champagne-gold prose-blockquote:bg-white/5 prose-blockquote:p-4 prose-blockquote:rounded-lg prose-blockquote:italic prose-blockquote:my-4
                  prose-a:text-champagne-gold prose-a:underline hover:prose-a:text-champagne-light"
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
              />

              {/* Share and Tags Section */}
              {selectedArticle.seoKeywords && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <Tag className="w-4 h-4 text-champagne-gold shrink-0 sm:block hidden" />
                  <span className="text-xs text-gray-500 font-bold sm:block hidden">برچسب‌ها:</span>
                  {selectedArticle.seoKeywords.split(',').map((kw, idx) => (
                    <span key={idx} className="text-[10px] bg-navy-card text-gray-300 border border-white/5 px-2.5 py-1 rounded-md font-bold">
                      #{kw.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Live CTA banner inside post */}
              <div className="bg-gradient-to-br from-navy-card to-navy-bg p-6 rounded-2xl border border-champagne-gold/25 relative overflow-hidden mt-8 space-y-4">
                <div className="absolute top-0 left-0 w-32 h-32 bg-champagne-gold/5 rounded-full blur-2xl" />
                
                <h4 className="text-white text-sm font-black font-sans">بررسی وضعیت و تدوین روش میانبر موفقیت شما</h4>
                <p className="text-xs text-gray-400 font-medium leading-relaxed font-sans text-justify">
                  همین امروز می‌توانید وضعیت آمادگی خود را با سیستم آنلاین ارتقا دهید یا وقت مشاوره مستقیم تلفنی را برای تحلیل تخصصی با حضور همکاران ارشد مربیگری آکادمی ثبت نمایید.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={onOpenAssessment}
                    className="bg-champagne-gold text-navy-dark hover:bg-champagne-light transition-colors text-xs font-black px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    شروع ارزیابی آنلاین رایگان
                  </button>
                  <button
                    onClick={onOpenBooking}
                    className="bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    رزرو وقت مشاوره تلفنی
                  </button>
                </div>
              </div>

            </div>

            {/* Right Sidebar panels */}
            <div className="space-y-6">
              
              {/* Box 1: Educational protocol */}
              <div className="bg-navy-card border border-white/5 p-5 rounded-2xl space-y-4">
                <h3 className="font-bold text-white text-xs border-r-2 border-champagne-gold pr-2">سیستم مربیگری عرفان دهقان</h3>
                <p className="text-[11px] text-gray-400 leading-relaxed text-justify font-bold">
                  ما در آکادمی عرفان دهقان با حذف کلاس‌های شلوغ و متدهای منسوخ گروهی، تکیه مطلق بر یادگیری انفرادی VIP و تحلیل فشرده و روزانه تسک‌های اسپیکینگ و رایتینگ شما داریم.
                </p>
                
                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-2 text-xs">
                    <span className="w-5 h-5 bg-champagne-gold/15 text-champagne-gold flex items-center justify-center rounded text-[11px] font-bold shrink-0">۱</span>
                    <span className="text-gray-300 font-semibold text-[11px]">مربیگری انفرادی ۱۰۰٪ اختصاصی</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <span className="w-5 h-5 bg-champagne-gold/15 text-champagne-gold flex items-center justify-center rounded text-[11px] font-bold shrink-0">۲</span>
                    <span className="text-gray-300 font-semibold text-[11px]">بروزرسانی روزانه فیدبک‌های صوتی تصحیح رایتینگ</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <span className="w-5 h-5 bg-champagne-gold/15 text-champagne-gold flex items-center justify-center rounded text-[11px] font-bold shrink-0">۳</span>
                    <span className="text-gray-300 font-semibold text-[11px]">ارتقای میانگین نمره آیلتس شما در کمترین مدت زمان</span>
                  </div>
                </div>
              </div>

              {/* Box 2: SEO and canonical metadata display just to showcase compliance */}
              {selectedArticle.canonical && (
                <div className="bg-navy-card border border-white/5 p-5 rounded-2xl text-[10px] text-gray-500 font-bold space-y-2">
                  <div className="flex items-center gap-1 text-champagne-gold">
                    <Globe className="w-3.5 h-3.5 text-champagne-gold shrink-0" />
                    <span>لینک معتبر سئو (SEO Indexation)</span>
                  </div>
                  <div className="break-all bg-navy-bg border border-white/5 p-2 rounded-lg font-mono text-[9px] text-slate-400 select-all">
                    {selectedArticle.canonical}
                  </div>
                  <span>این آدرس به طور بهینه در نتایج برای کراولرهای گوگل با ساختار معتبر (Canonical Standard) نشانه‌گذاری شده است.</span>
                </div>
              )}

              {/* Contact panel */}
              <div className="bg-gradient-to-l from-navy-card to-navy-bg border border-white/5 p-5 rounded-2xl text-center space-y-3.5">
                <p className="text-[10px] text-gray-400 font-bold">ارتباط تلفنی مستقیم با پشتیبانی آموزش</p>
                <div className="text-lg font-black text-champagne-gold font-mono tracking-wider" dir="ltr">02191090348</div>
                <a 
                  href="tel:02191090348" 
                  className="bg-champagne-gold/10 hover:bg-champagne-gold text-champagne-gold hover:text-navy-dark border border-champagne-gold/25 block py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  همین حالا تماس بگیرید
                </a>
              </div>

            </div>
          </div>
        )}

      </section>

      {/* Footer copyright */}
      <footer className="border-t border-white/5 bg-navy-card/90 py-5 text-center text-xs text-gray-500 font-medium">
        &copy; {new Date().getFullYear()} تمام حقوق محفوظ است - مربیگری تخصصی آیلتس عرفان دهقان
      </footer>

    </div>
  );
}
