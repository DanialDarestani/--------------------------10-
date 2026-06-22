import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  ArrowRight, 
  Compass, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles, 
  FileText, 
  Users, 
  Target, 
  ShieldCheck, 
  Clock, 
  BookOpen, 
  ChevronDown, 
  ChevronUp,
  ChevronLeft,
  Award,
  Zap,
  Globe,
  Milestone
} from 'lucide-react';

interface GeneralPageProps {
  onBack: () => void;
  onStartAssessment: () => void;
  onBookConsult: () => void;
}

export default function GeneralPage({ onBack, onStartAssessment, onBookConsult }: GeneralPageProps) {
  // Accordion state for General FAQs
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(3);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // General programs dataset
  const generalPrograms = [
    {
      title: 'برنامه جامع جنرال (Full General Coaching)',
      duration: 'دوره فشرده ۱۲ الی ۱۶ هفته',
      description: 'کامل‌ترین و بهینه‌ترین حالت برای افرادی که به دنبال گرفتن CLB 9 (معادل نمره رایتینگ ۷ و بقیه مهارت‌ها بالای ۸) جهت پرونده‌های مهاجرتی کانادا (Express Entry) یا ویزای کار استرالیا هستند.',
      target: 'متقاضیان مهاجرت کاری جاب‌آفر، اکسپرس انتری، سرمایه‌گذاری و پیوست به خانواده در استرالیا، کانادا و انگلستان.',
      highlights: [
        'فرمول نویسی ویژه نامه نگاری رایتینگ تسک ۱ جنرال',
        'شبیه‌سازی کامل جلسات مصاحبه ویزای کار و مهاجرت کاری',
        'پایش روزانه تکالیف و آنالیز مستمر تلفظ و کلوهای کلامی'
      ],
      price: 'مناسب مهاجرت سریع اکسپرس انتری',
      badge: 'پرفروش‌ترین ماژول جنرال'
    },
    {
      title: 'مسیر ضربتی و کوتاه جنرال (Fast-track Support)',
      duration: 'بوت‌کمپ فوق سریع ۶ الی ۸ هفته',
      description: 'ویژه داوطلبانی با سطح زبانی قابل قبول که به علت محدودیت‌های زمانی شدید یا بسته شدن سریع سهمیه‌های استانی، باید سریعاً به نمره مطلوب برسند.',
      target: 'افرادی که ددلاین بسیار نزدیک و زیر ۲ ماه دارند و خواهان بازخورد ضربتی بر اشتباهات کلیدی خود هستند.',
      highlights: [
        'آنالیز فشرده گرامری و ساختار های نامه نگاری بدون اتلاف وقت',
        '۳ مرحله آزمون ماک جنرال کامپیوتری پرسرعت با جواب فوری',
        'ارائه قالب‌های آماده (Templates) بازخورد اگزمینر جهت نامه ها'
      ],
      price: 'ضربتی و بهینه برای ضرب‌الاجل‌ها',
      badge: 'رفع سریع تعلیق پرونده'
    },
    {
      title: 'مربیگری تک مهارت جنرال (Skill-specific Coaching)',
      duration: 'دوره تمرکزی مهارتی ۶ هفته ای',
      description: 'تمرکز مطلق بر مهارت رایتینگ (Writing) یا اسپیکینگ (Speaking) جهت افرادی که در آزمون‌های قبلی در سه لایسنس نمره بالا داشتند اما در یکی از مهارت‌ها گیر افتاده‌اند.',
      target: 'داوطلبانی که سه مهارت را بالای ۷.۵ گرفته‌اند اما رایتینگ ۶ یا ۶.۵ پرونده مهاجرتی آنها را معطل کرده است.',
      highlights: [
        'بررسی و تصحیح نامحدود روزانه ساختارهای نگارشی غیرتکراری',
        'رفع لکنت زبانی، تلفظ غلط و خطاهای سیستماتیک گفتاری',
        'شناخت کامل تله‌های اگزمینر روی معیارهای Coherence و Task Response'
      ],
      price: 'تمرکز تخصص ویژه گره‌گشایی نمره',
      badge: 'تضمین تک مهارت'
    }
  ];

  // Success cases for general studies
  const caseStudies = [
    {
      name: 'مهندس بابک فرزانه',
      purpose: 'مهاجرت کاری به استرالیا (ساب‌کلاس ۱۸۹)',
      scoreBefore: 'نمره کل ۶.۰ (رایتینگ ۵.۵)',
      scoreAfter: 'نمره کل ۷.۵ (رایتینگ ۷.۰، لیسنینگ ۸.۵)',
      timeline: '۳ ماه कोचिंग مربیگری شبانه‌روزی آکادمی',
      quote: 'سیستم ثبت اکسپرس انتری من لنگ نمره رایتینگ ۷ بود. نامه نگاری را همیشه سنتی و اشتباه مینوشتم، اما متد آکمی به من یاد داد چطور در تسک ۱ لحن صمیمانه یا رسمی را دقیق رعایت کنم.'
    },
    {
      name: 'سارا کریمی',
      purpose: 'کسب CLB 9 اکسپرس انتری کانادا',
      scoreBefore: 'نمره کل ۶.۵ (اسپیکینگ ۶.۰)',
      scoreAfter: 'نمره کل ۸.۰ (اسپیکینگ ۸.۰، ریدینگ ۷.۵)',
      timeline: 'دوره فشرده ۱۰ هفته‌ای با نقشه مهارتی روزانه',
      quote: 'با کمک منتور ارشد آکادمی خطاهای گرامری ناخودآگاهی که سال‌ها داشتم را کنار گذاشته و با کلوپ اسپیکینگ مکث‌های استرسی من ریشه‌کن شد. نمره اسپیکینگ ۸ معجزه پلتفرم بود.'
    },
    {
      name: 'الهه وکیلی',
      purpose: 'جاب آفر و ویزای کادر درمان انگلستان',
      scoreBefore: 'نمرات کلی ۶.۰ (ریدینگ ۵.۵)',
      scoreAfter: 'نمره کل ۷.۰ (تک‌تک مهارت‌ها بالای ۷)',
      timeline: 'دوره ضربتی فست ترک ۶ هفته‌ای',
      quote: 'فرصت ارسال مدارک بریتانیای من در حال انقضا بود. برنامه ضربتی روزانه آکادمی برای ریدینگ جنرال سرعت خواندنم را بالا برد و باعث شد نمره ۷ واقعی را بدست آورم.'
    }
  ];

  // General FAQ list
  const faqs = [
    {
      q: 'آزمون آیلتس Academic یا General؟ کدام برای من مناسب است؟',
      a: 'اگر به دنبال اخذ پذیرش تحصیلی، بورس‌های دانشگاهی و کارهای پژوهشی یا بورس تحصیلی دکترا هستید، باید آیلتس آکادمیک بدهید. اما اگر قصد مهاجرت اقامتی، پرونده کاری جاب‌آفر، اکسپرس انتری یا ویزای اقامتی استرالیا و نیوزیلند را دارید، آزمون جنرال مدنظر سازمان‌های مهاجرتی است. همیشه قبل از ثبت‌نام پیش‌نیاز دقیق سازمان مقصد را بررسی کنید.'
    },
    {
      q: 'اگر زمان بسیار کمی داشته باشم، آیا فرآیند مربیگری کارساز است؟',
      a: 'بله. برای افرادی با مهلت زمانی کوتاه، مسیر fast-track (ضربتی) را فعال می‌کنیم. در این مسیر با حذف کلیه تمرینات مازاد، مستقیماً سراغ فرمول نویسی رایتینگ و رفع اشکال خطاهای گفتاری اسپیکینگ رفته و با تست‌های منظم شبیه‌سازی کامپیوتری، در کمترین زمان ممکن پرونده آیلتس شما را می‌بندیم.'
    },
    {
      q: 'اگر فقط یک مهارت (مثلاً رایتینگ) ضعیف باشد آیا پکیج خاصی وجود دارد؟',
      a: 'قطعاً. دوره Skill-specific ما به شکل متمرکز روی یک مهارت واحد قفل می‌شود. شما نیازی به خواندن لیسنینگ یا ریدینگ ندارید، بلکه با اختصاص مربی انفرادی، روزانه چندین تسک نگارشی یا صوتی ارسال کرده و بر اساس معیارهای چهارگانه اگزمینر آیلتس بازخورد صوتی و اصلاحی دریافت خواهید کرد.'
    },
    {
      q: 'آیا تک‌تک جزئیات برنامه و مربیگری برای مهاجرت شخصی‌سازی می‌شود؟',
      a: 'بله. هیچ دو پرونده مهاجرتی ساعات آزاد شغلی یا دغدغه‌های روحی یکسانی ندارند. برنامه مطالعاتی روزانه پس از انجام تست عیب‌یابی اولیه و سنجش گپ نمره شما، دقیقاً با ساعات کار روزمره، سطح استرس زمانی و نمرات هدف مدنظر پوزیشنتان همگام‌سازی می‌شود.'
    },
    {
      q: 'منظور از معادل‌سازی نمرات آیلتس با شاخص CLB کانادا چیست؟',
      a: 'شاخص CLB (Canadian Language Benchmark) سیستم معيارسنجی اداره مهاجرت کاناداست. برای مثال کسب نمره CLB 9 که امتیاز فوق‌العاده‌ای در اکسپرس انتری دارد، معادل گرفتن نمره ۸ در لیسنینگ و حداقل ۷ در سه مهارت دیگر (رایتینگ، ریدینگ، اسپیکینگ) است. مربی دپارتمان جنرال با تمرکز ویژه روی لیسنینگ و رایتینگ تلاش می‌کند این فرمول طلایی را برای شما محقق کند.'
    },
    {
      q: 'در رایتینگ تسک ۱ جنرال، تفاوت نامه‌های رسمی، نیمه‌رسمی و غیررسمی چیست؟',
      a: 'تفاوت بنیادین در لحن نگارش (Tone)، انتخاب کلمات (Lexical Resource) و فرمول شروع و پایان‌بندی نامه‌ها است. مربی شما در قالب قالب‌های آماده و استاندارد، اصول خطاب قراردادن، تشریح سناریوهای رایج و ساختارهای گرامری خاص نامه غیراستاندارد یا اداری را موشکافی می‌کند.'
    },
    {
      q: 'آیا لهجه در نمره اسپیکینگ آیلتس فاکتور تعیین کننده‌ای است؟',
      a: 'خیر. بر اساس معیارهای رسمی رسیورهای آیلتس، داشتن لهجه مادری ایرادی ندارد بلکه وضوح تلفظ (Pronunciation)، روانی کلام و عدم مکث‌های غیرطبیعی (Fluency and Coherence) ملاک اصلی ارزیابی اگزمینرها است.'
    },
    {
      q: 'آزمون شبیه‌ساز جنرال چه مزیت‌هایی برای داوطلبان پرمشغله دارد؟',
      a: 'آزمون آزمایشی ما دقیقاً منطبق با استرس‌های زمانی روز آزمون شما چیده شده است و به شما کمک می‌کند مدیریت زمان در بخش ریدینگ جنرال که سوالات طولانی دارد را به خوبی فرا بگیرید و با خونسردی کامل در آزمون اصلی مستقر شوید.'
    }
  ];

  return (
    <div className="font-sans text-right">
      
      {/* SECTION 1 - HERO */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-navy-dark">
        {/* Subtle decorative glowing backdrops */}
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute top-12 right-10 w-96 h-96 bg-navy-light/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10 space-y-8">
          
          {/* Back to Home Button Link */}
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-champagne-gold transition-colors font-bold cursor-pointer bg-navy-card/60 p-2.5 px-4 rounded-xl border border-white/5 active:scale-95 duration-150"
          >
            <ArrowRight className="w-4 h-4 ml-1" />
            بازگشت به صفحه اصلی آکادمی
          </button>

          {/* Luxury display tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy-card border border-champagne-gold/30 rounded-full text-xs text-champagne-gold font-bold">
            <Globe className="w-4 h-4" />
            <span>بخش آمادگی جنرال برای کار آفرینی و پرونده‌های مهاجرتی</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight animate-fade-in">
            مسیر آمادگی <span className="text-gradient bg-gradient-to-l from-champagne-gold via-champagne-light to-champagne-gold bg-clip-text text-transparent">IELTS General</span> برای مهاجرت و کار
          </h1>

          {/* Subheadline description */}
          <p className="text-gray-400 text-sm md:text-base max-w-3xl leading-relaxed">
            اگر برای کسب حداکثر نمره کارنامه اکسپرس انتری کانادا یا امتیازهای بالای استرالیا به مدرک آیلتس جنرال نیاز دارید، نگران زمان نباشید. در اینجا با قوی‌ترین روش‌های روز‌آمد و پایش آنلاین مربیگری، پرونده مهاجرتی شما در کوتاهترین گانت مطالعاتی ثمر خواهد داد.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-3.5 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-xl gold-glow cursor-pointer text-center"
            >
              ارزیابی General من و شروع آنالیز عیب‌یابی
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-6 py-3.5 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو مشاوره فوری تلفنی پرونده
            </button>
          </div>

          {/* Stat panel showing general success metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-white/5">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase block tracking-wider font-mono">CLB 9 Success Rate</span>
              <span className="text-xl font-extrabold text-white font-mono">91.7%</span>
              <span className="text-[10px] text-champagne-gold block">موفقیت داوطلبان در کسب نمرات طلایی</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Avg Timeline Gain</span>
              <span className="text-xl font-extrabold text-white font-mono">-6.5 Weeks</span>
              <span className="text-[10px] text-emerald-400 block font-sans">کاهش زمان آمادگی نسبت به بقیه سنترها</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">General Letters Corrector</span>
              <span className="text-xl font-extrabold text-white font-mono">Unlimited</span>
              <span className="text-[10px] text-champagne-gold block">تصحیح روزانه نامه‌ها تا شب آزمون</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Exam Platform</span>
              <span className="text-xl font-extrabold text-white font-mono">General CBT</span>
              <span className="text-[10px] text-gray-400 block">شبیه‌ساز اختصاصی نامه و اسپیکینگ</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2 - THIS PATH IS FOR YOU IF */}
      <section className="py-16 bg-navy-deep border-t border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">بررسی واجدین شرایط طلایی</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">این مسیر دقیقاً برای شماست اگر:</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">هدف مهاجرتی داری</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                قصد ساخت پرونده اکسپرس انتری کانادا، اقامت دائم استرالیا، یا اخذ کارت اقامت پیوند خانواده را دارید.
              </p>
            </div>

            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">برای کار نیاز به IELTS داری</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                جاب آفر معتبری از شرکت‌های بین‌المللی دریافت کرده‌اید و ارائه کارنامه زبان آیلتس شرط اصلی فعال شدن بند ویزاست.
              </p>
            </div>

            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">کمبود وقت و ددلاین داری</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                امتیاز سن شما یا راندهای ارزیابی مهاجرت در شرف تغییر است و نباید ماه‌ها در کلاس‌های عمومی بیهوده وقت تلف کنید.
              </p>
            </div>

            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">برنامه عملی و سریع می‌خواهی</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                به دنبال آموزش‌های فرعی ادبیات انگلیسی نیستید، بلکه صرفاً فرمول‌های کسب نمره، تکنیک‌های نامه‌نگاری و پایش گام‌به‌گام مدنظرتان است.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - COMMON GENERAL CHALLENGES */}
      <section className="py-16 bg-navy-dark border-t border-white/5 text-right">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Right block: descriptive text with problem description */}
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs text-red-400 font-bold tracking-wider block">ریسک‌های اصلی داوطلبان جنرال</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">چرا پرونده‌های مهاجرتی پشت سد آیلتس جنرال متوقف می‌شوند؟</h2>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                متفاوت بودن لحن نامه‌نگاری با مقاله‌ها در ماژول جنرال، تفاوت جدی ساختاری با آکادمیک دارد. اکثر داوطلبان به خاطر مشغله‌های شدید کاری، ناهماهنگی بین سطح فعلی با امتیاز هدف، و پراکندگی منابع مطالعاتی به نتیجه نمی‌رسند.
              </p>
            </div>

            {/* Left block: bento challenges mapped dynamically */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">ندانستن تفاوت ساختاری Academic و General</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    استفاده از ساختارهای فوق رسمی آکادمیک در رایتینگ تسک ۱ جنرال (که غالباً صمیمانه یا نیمه‌رسمی است) باعث سقوط نمره کوهرنس می‌شود.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">کمبود زمان شدید به خاطر مشغله‌های شغلی بازار کار</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    شاغلین فرصت کافی برای همگام‌سازی ساعات تدریس ندارند؛ لذا داشتن برنامه میکرو مطالعاتی روزانه کاملاً شخصی با رصد منتور الزامی است.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">پخش بودن منابع و کتب آموزشی متعدد بیهوده</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    مطالعه همزمان ده‌ها کانال تلگرامی و کتاب‌های لیسنینگ نامرتبط باعث آشفتگی ذهنی فرد در زمان نزدیک آزمون می‌گردد.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">نمره پایین در یک مهارت خاص و قفل شدن امتیاز CLB</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    گاهی به علت داشتن نمره ۶ یا ۶.۵ در یکی از مهارت‌های اسپیکینگ یا رایتینگ، کل امتیاز Express Entry شما در سیستم از دست می‌رود.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4 - OUR GENERAL APPROACH */}
      <section className="py-20 bg-navy-deep border-t border-b border-white/5 relative">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">رویکرد هدفمند و سریع جنرال</span>
            <h2 className="text-3xl font-extrabold text-white">رویکرد استراتژیک آکادمی ما برای آیلتس جنرال</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
              مهاجرت نباید پشت سد آیلتس متوقف شود. متد ۵ گام ما شما را در اقیانوس آرام قبولی لنگر می‌اندازد.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            
            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۱</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">تشخیص دقیق هدف پرونده</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                بررسی نهایی امتیاز‌های مورد نیاز در چارت Express Entry جهت طراحی گشایش مسیر.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 1: Goal Target</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۲</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">سطح‌سنجی تخصصی گرامر</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                آنالیز پنهان‌ترین خطاهای گرامری در رایتینگ جهت جلوگیری از کاهش‌های نمره بیهوده به هنگام نگارش.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 2: Diagnosis</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۳</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Compass className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">اولویت‌بندی مهارت‌های امتیازآور</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                تمرکز روی اسپیکینگ و رایتینگ که مهارت‌های پرخطای شاغلین به حساب می‌آیند.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 3: Priorities</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۴</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">تمرین کامپایل و هدفمند</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                تصحیحات بی سابقه زیر ۱۲ ساعت رایتینگ و بازخوردهای کلامی منتور به داوطلب.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 4: Smart Drills</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۵</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">پایلوت آزمون شبیه‌ساز</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                برگزاری آزمون شبیه‌ساز کامپیوتری و تایید نهایی کیفیت پذیرش قبل از پرداخت هزینه آزمون به سازمان رسمی.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 5: Readiness</div>
            </div>

          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onStartAssessment}
              className="bg-transparent border-2 border-champagne-gold/40 text-champagne-light hover:border-champagne-gold hover:text-white px-8 py-3 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer"
            >
              شروع ارزیابی تشخیصی جنرال (رایگان)
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 5 - SUITABLE PROGRAMS */}
      <section className="py-20 bg-navy-dark">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">دوره‌های پیشرفته جنرال</span>
            <h2 className="text-3xl font-extrabold text-white">برنامه‌های مربیگری متناسب با اهداف مهاجرتی شما</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
              طراحی‌شده برای سه دسته داوطلبان با نیازهای گوناگون علمی. تمام برنامه‌ها بر پایه تعهد متقابل هستند.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {generalPrograms.map((prog, index) => (
              <div 
                key={index} 
                className={`bg-navy-card p-6 md:p-8 rounded-3xl border-2 hover:border-champagne-gold transition-all duration-300 flex flex-col justify-between relative ${
                  index === 0 ? 'border-champagne-gold/50 gold-glow' : 'border-white/5'
                }`}
              >
                <div>
                  {index === 0 && (
                    <span className="absolute -top-3.5 right-6 bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark text-[9px] font-black font-sans px-3.5 py-1 rounded-full uppercase tracking-wider">
                      {prog.badge}
                    </span>
                  )}
                  {index !== 0 && (
                    <span className="inline-block bg-navy-light text-champagne-light text-[9px] font-bold px-2.5 py-0.5 rounded-full mb-4">
                      {prog.badge}
                    </span>
                  )}

                  <h3 className="text-base md:text-lg font-extrabold text-white leading-tight mb-2 pt-2">
                    {prog.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs font-bold text-champagne-gold mb-6 font-mono">
                    <Clock className="w-4 h-4" />
                    <span>{prog.duration}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {prog.description}
                  </p>

                  <div className="border-t border-white/5 pt-4 mb-6">
                    <span className="text-[10px] text-gray-500 block mb-1">چه کسانی از این دوره بیشترین نفع را می‌برند؟</span>
                    <p className="text-xs text-gray-400 italic leading-relaxed">
                      {prog.target}
                    </p>
                  </div>

                  <div className="space-y-2.5 mb-8">
                    <span className="text-[11px] font-bold text-white block">ویژگی‌های طلایی این مسیر:</span>
                    {prog.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <div className="text-[10px] text-gray-500 mb-2">شهریه و شرایط پرداخت:</div>
                  <div className="flex justify-between items-center bg-navy-dark/60 p-3 rounded-xl">
                    <span className="text-xs text-champagne-light">{prog.price}</span>
                    <button 
                      onClick={onStartAssessment}
                      className="bg-champagne-gold text-navy-dark text-[10px] font-bold py-1.5 px-3 rounded-lg hover:bg-white transition-all cursor-pointer"
                    >
                      ثبت ارزیابی اولیه
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6 - SUCCESS STORIES */}
      <section className="py-20 bg-navy-deep border-t border-b border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">اسناد افتخار و خروجی‌های واقعی جنرال</span>
            <h2 className="text-3xl font-extrabold text-white">از بن بست آیلتس تا صعود به امتیازات طلایی اکسپرس انتری</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
              داستان داوطلبانی گرانقدر که با برنامه‌ریزی شخصی، فواصل نمره فشرده را پر کرده و کارنامه قبولی خود را آپلود کردند.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-6 flex flex-col justify-between hover:border-champagne-gold/30 transition-all">
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <div>
                      <h4 className="font-extrabold text-sm text-white">{study.name}</h4>
                      <span className="text-[10px] text-champagne-gold font-medium block">{study.purpose}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-300 italic leading-relaxed text-justify">
                    &quot;{study.quote}&quot;
                  </p>
                </div>

                <div className="bg-navy-dark/50 p-4 rounded-xl border border-white/5 space-y-2">
                  <div className="flex justify-between text-[11px] text-gray-400">
                    <span>نمره قبل آکادمی:</span>
                    <del className="text-red-400 font-mono font-bold">{study.scoreBefore.split(' ')[2]}</del>
                  </div>
                  <div className="flex justify-between text-xs text-white">
                    <span>نمره کسب شده نهایی:</span>
                    <strong className="text-emerald-400 font-mono font-bold">{study.scoreAfter.split(' ')[2]}</strong>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 pt-1.5 border-t border-white/5">
                    <span>مدت زمان آمادگی:</span>
                    <span>{study.timeline}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 7 - FAQ ACCORDION */}
      <section className="py-20 bg-navy-dark">
        <div className="container mx-auto px-4 max-w-3xl">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block font-sans">پاسخ‌های گام‌به‌گام برای متقاضیان مهاجرتی</span>
            <h2 className="text-3xl font-extrabold text-white">سوالات متداول داوطلبان آیلتس جنرال</h2>
            <p className="text-gray-400 text-xs md:text-sm">
              شفافیت اساس کار ماست. اگر هنوز سوالی دارید پاسخ دقیق خود را در زیر مرور فرمایید.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.slice(0, visibleCount).map((faq, index) => (
              <div 
                key={index}
                className="bg-navy-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-right p-5 flex items-center justify-between gap-4 font-extrabold text-xs md:text-sm text-white hover:text-champagne-gold transition-colors focus:outline-none cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-champagne-gold shrink-0 transition-transform duration-300 ${
                      activeFaq === index ? 'transform rotate-180' : ''
                    }`} 
                  />
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-gray-400 leading-relaxed border-t border-white/5 mr-0">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Show More / Show Less Pagination Control for General FAQ */}
          {faqs.length > 4 && (
            <div className="flex justify-center gap-3 mt-8">
              {visibleCount < faqs.length ? (
                <button
                  onClick={() => setVisibleCount(prev => Math.min(prev + 4, faqs.length))}
                  className="px-6 py-2.5 bg-navy-card hover:bg-navy-light text-champagne-gold border border-champagne-gold/30 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer gold-glow hover:scale-105"
                >
                  <span>نمایش سوالات بیشتر</span>
                  <ChevronDown className="w-4 h-4 animate-bounce" />
                </button>
              ) : null}
              {visibleCount > 4 && (
                <button
                  onClick={() => setVisibleCount(4)}
                  className="px-6 py-2.5 bg-navy-card hover:bg-navy-light text-gray-400 hover:text-white border border-white/5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>نمایش کمتر</span>
                  <ChevronUp className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

        </div>
      </section>

      {/* SECTION 8 - FINAL CTA */}
      <section className="py-20 bg-gradient-to-b from-navy-deep to-navy-dark relative border-t border-white/5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy-card border border-champagne-gold/35 rounded-full text-xs text-champagne-gold font-bold">
            <Award className="w-4 h-4" />
            <span>تضمین پذیرش و ارتقا نمره با مربیگری عرفان دهقان</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight animate-fade-in">
            امتیاز پرونده اقامتی و شغلی خود را به خطر نیندازید
          </h2>

          <p className="text-gray-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            هیچ راه میانبری جز شروع هدفمند و تمرین با قالب‌های تایید شده اگزمینر وجود ندارد. اولین ارزیابی تشخیصی ما را به صورت آنلاین انجام دهید تا تخمینی دقیق از فاصله نمره دریافت کنید.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-10 py-4 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-2xl gold-glow cursor-pointer text-center"
            >
              ارزیابی دیجیتال General را شروع کن
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-8 py-4 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو جلسه حضوری یا تلفنی با منتور ارشد
            </button>
          </div>

          <div className="pt-6 font-mono text-[10px] text-slate-500">
            No risks • Secure CLB diagnosis data • Direct immigration SLA feedback
          </div>

        </div>
      </section>

    </div>
  );
}
