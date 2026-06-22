import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  ArrowRight, 
  Calendar, 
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
  Flame,
  Milestone
} from 'lucide-react';

interface AcademicPageProps {
  onBack: () => void;
  onStartAssessment: () => void;
  onBookConsult: () => void;
}

export default function AcademicPage({ onBack, onStartAssessment, onBookConsult }: AcademicPageProps) {
  // Accordion state for Academic FAQs
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(3);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Suitable programs dataset
  const academicPrograms = [
    {
      title: 'برنامه جامع آکادمیک (Full Academic Coaching)',
      duration: 'دوره فشرده ۱۶ الی ۲۴ هفته',
      description: 'طراحی ویژه داوطلبانی که از سطح ابتدایی/متوسط نیاز به کسب نمره ۷.۰ و بالاتر در آیلتس آکادمیک دارند. شامل تصحیح روزانه نامحدود و مربی اختصاصی.',
      target: 'متقاضیان بورسیه دکترا و اپلای ارشد در دانشگاه‌های ممتاز گروه Russell و Ivy League',
      highlights: [
        'سیستم تصحیح مکتوب اگزمینر در کمتر از ۱۲ ساعت',
        '۶ مرحله آزمون ماک کامپیوتر کاملاً شبیه‌سازی‌شده',
        'دسترسی VIP به بانک سوالات اختصاصی آکادمی'
      ],
      price: 'تخمین ویژه بر اساس سطح ارزیابی اولیه',
      badge: 'محبوب‌ترین مسیر تحصیل'
    },
    {
      title: 'بوت‌کمپ تخصصی رایتینگ آکادمیک (Writing Intensive)',
      duration: 'دوره فوق فشرده ۸ هفته',
      description: 'تمرکز بی‌رحمانه روی Task 1 (توصیف نمودارهای آماری، چارت‌ها و پروسه‌ها) و Task 2 (مقالات استدلالی آکادمیک) جهت شکستن سقف نمره ۶.۰.',
      target: 'داوطلبانی که نمرات لیسنینگ/ریدینگ عالی دارند اما رایتینگ سد راه پذیرش نهایی دانشگاه آنها شده است.',
      highlights: [
        'تکنیک‌های فرمول‌نویسی جملات پیچیده برای Band 7.5+',
        'تحلیل موشکافانه اشتباهات گرامری کلامی تکرارشونده',
        '۲۰ جلسه کارگاهی آفلاین و فیدبک صوتی خط‌به‌خط روی تمرینات'
      ],
      price: 'دوره‌های تمرکز مهارتی مربیگری',
      badge: 'بیشترین نرخ ثبت‌نام'
    },
    {
      title: 'ماژول ارتقای اسپیکینگ و دایره لغات آکادمیک (Speaking Support)',
      duration: 'دوره مستمر ۱۰ هفته ای',
      description: 'تقویت همزمان روانی کلام، ایده‌پردازی سریع برای تاپیک‌های آکادمیک و علمی، و استفاده دقیق از اصطلاحات تخصصی در مصاحبه با اگزمینر.',
      target: 'متقاضیانی که هنگام مصاحبه مکث‌های طولانی دارند و نیازمند تقویت اعتمادبه‌نفس در بحث‌های تحلیلی هستند.',
      highlights: [
        'شبیه‌سازی مصاحبه زنده مشابه سنترهای رسمی آیلتس',
        'کلوپ اسپیکینگ تعاملی هفتگی با حضور منتور ارشد',
        'ارائه واژگان طلایی موضوعی آکادمیک بر اساس معیارهای سنجش Lexical Resource'
      ],
      price: 'پکیج همراه توسعه کلامی',
      badge: 'پیشنهادی برای مصاحبه‌ها'
    }
  ];

  // Case studies for academic success
  const caseStudies = [
    {
      name: 'پگاه طباطبایی',
      university: 'دانشگاه فنی مونیخ (TUM) - آلمان',
      scoreBefore: 'نمره کل ۵.۵ (رایتینگ ۵.۰)',
      scoreAfter: 'نمره کل ۷.۵ (رایتینگ ۷.۰)',
      timeline: 'آمادگی فشرده ۴ ماهه در آکادمی',
      quote: 'بزرگترین مشکل من تحلیل نمودارهای تسک ۱ رایتینگ بود. با فرمول‌های طلایی آکادمی یاد گرفتم چطور مقایسه‌ها رو به شکل علمی بنویسم و نمره‌ام رو از ۵ به ۷ برسونم.'
    },
    {
      name: 'امیررضا صفری',
      university: 'دانشگاه تورنتو - کانادا',
      scoreBefore: 'نمره کل ۶.۰ (اسپیکینگ ۵.۵)',
      scoreAfter: 'نمره کل ۷.۰ (اسپیکینگ ۷.۵)',
      timeline: 'آمادگی ۳ ماهه با متد نقشه مهارتی الگوها',
      quote: 'ددلاین آپلود کارنامه‌ام تورنتو فقط ۳ ماه زمان داشت. اگر متد و برنامه‌ریزی روزانه منظم منتور آکادمی نبود محال بود بتونم در این زمان کوتاه لکنت زبانی اسپیکینگم رو برطرف کنم.'
    },
    {
      name: 'دکتر مریم امینی',
      university: 'پذیرش تخصص پزشکی - استرالیا',
      scoreBefore: 'نمره کل ۶.۵ (داشتن نمره ۷ در تک‌تک مهارت‌ها)',
      scoreAfter: 'نمره کل ۸.۰ (ریدینگ ۸.۵، رایتینگ ۷.۵)',
      timeline: 'دوره فوق فشرده رفع گره کور آکادمی',
      quote: 'سه بار با پکیج‌های مختلف کشور تست داده بودم ولی رایتینگم در ۶.۵ قفل بود. مربی آکادمی با بازخورد تکنیکال به من نشون داد چطور نمره Task Response خودم رو ارتقا بدم.'
    }
  ];

  // Academic FAQ list
  const faqs = [
    {
      q: 'چقدر طول می‌کشد تا از سطح فعلی به نمره هدف دانشگاه برسم؟',
      a: 'مدت زمان دقیق کاملاً بستگی به فاصله (Gap) نمره فعلی شما با نمره درخواستی دانشگاه دارد. به طور متوسط، در سیستم کوچینگ آکادمی، داوطلبان متعهد در یک دوره فشرده ۱۲ الی ۱۶ هفته‌ای قادر به کسب تا ۱.۵ نمره افزایش در باند آیلتس خود هستند. ارزیابی اولیه دیجیتال ما این زمان را با دقت بالای ۹۰٪ تخمین می‌زند.'
    },
    {
      q: 'اگر پایه‌ام در رایتینگ ضعیف باشد چطور برطرف می‌شود؟',
      a: 'در کارهای پژوهشی دانشگاهی، نمره رایتینگ گلوگاه اصلی است. ما آموزش را از تصحیح ساختار پایه جملات (Simple/Compound/Complex) شروع کرده و با ارائه الگوهای آکادمیک برای تحلیل انواع چارت، ترند، فرآیند و نقشه‌ها مطمئن می‌شویم که شما دغدغه‌ای برای بخش ساختاری نخواهید داشت. تصحیحات روزانه شما خط‌به‌خط تحلیل گرامری خواهند شد.'
    },
    {
      q: 'اگر فقط ۳ ماه زمان تا ددلاین آپلود کارنامه دانشگاه داشته باشم چه راهکاری وجود دارد؟',
      a: 'برای داوطلبانی با ددلاین فشرده، برنامه مطالعاتی ضربتی (CRASH STUDY PLAN) طراحی می‌کنیم. در این مسیر، ساعات مطالعه روزانه شما به بیش از ۴ ساعت ارتقا یافته و پایش تکالیف به جای هفتگی، به شکل روزانه انجام می‌شود تا مطمئن شویم هیچ اتلاف وقتی صورت نمی‌گیرد.'
    },
    {
      q: 'آیا برنامه متناسب با دانشگاه هدف و کشور مقصد تنظیم می‌شود؟',
      a: 'بله کاملاً. نیازمندی پذیرش دانشگاه‌های انگلیسی‌زبان برای مقاطع عالی متغیر است (مثلاً دانشگاه‌های کانادایی روی رایتینگ ۷ تاکید دارند، در حالی که برخی کشورهای اروپایی نمره کل ۶.۵ بدون زیرنمره زیر ۶ می‌خواهند). برنامه شما بر اساس دقیق‌ترین فاکتورهای دانشگاه انتخابی‌تان مهندسی معکوس می‌شود.'
    },
    {
      q: 'آیا پلتفرم شما شبیه‌سازی آزمون کامپیوتری (Computer-delivered) را هم پوشش می‌دهد؟',
      a: 'بله. آکادمی پلتفرم بومی منطبق بر شبیه‌ساز رسمی IDP دارد تا داوطلبان متقاضی آزمون کامپیوتری دقیقا با ابزار های هایلایت، نوت‌برداری، کپی-پیست و تایپ سریع آشنا گردند و استرس کار با سیستم را کاملاً خنثی سازند.'
    },
    {
      q: 'تصحیح رایتینگ‌های آکادمیک توسط چه کسانی و با چه استانداردی انجام می‌گیرد؟',
      a: 'تمامی رایتینگ‌های شما توسط مربی ارشد و اگزمینرهای معتبر بر اساس معیارهای چهارگانه آیلتس (TR, CC, LR, GRA) خط به خط تصحیح و تحلیل می‌شود. شما همراه برگه تصحیح شده، فایل صوتی آنالیز گرامری و ساختار شناسی واژگانی دریافت می‌کنید.'
    },
    {
      q: 'تفاوت ریدینگ آکادمیک با جنرال در چیست و چگونه با متون سخت مقاله روبرو شویم؟',
      a: 'متون ریدینگ آکادمیک طویل‌تر و برگرفته از ژورنال‌ها و کتاب‌های دانشگاهی با واژگان ثقیل علمی هستند. ما تکنیک‌های تندخوانی مانند Skimming و Scanning و همچنین روش‌های پیدا کردن کلمات کلیدی موازی (Paraphrasing) را با شما تمرین می‌کنیم تا در زمان ۶۰ دقیقه‌ای غافلگیر نشوید.'
    },
    {
      q: 'آیا برای اسپیکینگ آکادمیک پارتنر یا جلسات شبیه‌سازی زنده وجود دارد؟',
      a: 'بله. علاوه‌بر جلسات انفرادی با مربی ارشد خود، دسترسی به تالار اسپیکینگ داوطلبان آکادمی خواهید داشت تا با سایر کاربران در پارت‌های مختلف اسپیکینگ تمرین کنید. همچنین مینی آزمون‌های شبیه‌سازی زنده (MOCK SPEAKING) به صورت هفتگی برای شما برقرار است.'
    }
  ];

  return (
    <div className="font-sans text-right">
      
      {/* SECTION 1 - HERO */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-navy-dark">
        {/* Subtle decorative glowing backdrops */}
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute top-12 right-10 w-96 h-96 bg-navy-light/20 rounded-full blur-[100px] pointer-events-none" />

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
            <GraduationCap className="w-4 h-4" />
            <span>بخش آمادگی آکادمیک بورس و پذیرش بین‌الملل</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
            مسیر آمادگی <span className="text-gradient bg-gradient-to-l from-champagne-gold via-champagne-light to-champagne-gold bg-clip-text text-transparent">IELTS Academic</span> برای متقاضیان تحصیل
          </h1>

          {/* Subheadline description */}
          <p className="text-gray-400 text-sm md:text-base max-w-3xl leading-relaxed">
            اگر برای اپلای مقاطع ارشد، دکترا یا تخصص‌های علوم پزشکی به یک Band Score آکادمیک معین نیاز دارید، تکرارهای بیهوده سنتی را کنار بگذارید. در اینجا متناسب با سطح فعلی و مهلت زمانی شما، قوی‌ترین مربیگری اختصاصی آیلتس را تجریه خواهید کرد.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-3.5 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-xl gold-glow cursor-pointer text-center"
            >
              ارزیابی Academic من و شروع فرآیند عارضه‌یابی
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-6 py-3.5 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو مشاوره فوری تلفنی
            </button>
          </div>

          {/* Stat panel showing academic trust items */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 border-t border-white/5">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 uppercase block tracking-wider font-mono">Acceptance Rate</span>
              <span className="text-xl font-extrabold text-white font-mono">94.2%</span>
              <span className="text-[10px] text-champagne-gold block">نرخ قبولی نهایی دانشجویان اپلای</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Average Band Gain</span>
              <span className="text-xl font-extrabold text-white font-mono">+1.5 Band</span>
              <span className="text-[10px] text-emerald-400 block">میانگین رشد نمره تا پایان دوره</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Writing SLA Return</span>
              <span className="text-xl font-extrabold text-white font-mono">&lt; 12 Hours</span>
              <span className="text-[10px] text-champagne-gold block">مدت تصحیح اساسی هر مشق و تمرین</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">Exam Simulators</span>
              <span className="text-xl font-extrabold text-white font-mono">Mock CBT</span>
              <span className="text-[10px] text-gray-400 block">برگزاری آزمون کامپیوتری زنده</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2 - THIS PATH IS FOR YOU IF */}
      <section className="py-16 bg-navy-deep border-t border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">تحلیل هوشمند تطبیق هدف</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">این مسیر دقیقاً برای شماست اگر:</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">اپلای دانشگاه دارید</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                قصد ادامه تحصیل در مقاطع عالیه خارج از کشور یا اخذ رتبه استادیاری و پژوهشی در مطرح‌ترین مراکز علمی دارید.
              </p>
            </div>

            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">Band هدف مشخص دارید</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                دانشگاه یا پوزیشن شغلی رویایى شما حداقل نمره‌ای مثل ۷ یا ۷.۵ یا حتی حداقل نمره معینی در هر بند مهارتی تعهد کرده است.
              </p>
            </div>

            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">Deadline نزدیک دارید</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                مهلت آپلود کارنامه به پرتال دانشگاه فشرده است و فرصتی برای تلاش و خطاهای چندباره مطالعاتی با پکیج‌های سنتی ندارید.
              </p>
            </div>

            <div className="bg-navy-card p-6 border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-colors">
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-white">حساسیت روی Task 1/2</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                می‌دانید در رایتینگ تسک ۱ آکادمیک (توصیف گراف) یا رایتینگ تسک ۲ برای داشتن کوهیرنس بالا نیازمند تکنیک‌های دقیق اگزمینر هستید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 - COMMON ACADEMIC CHALLENGES */}
      <section className="py-16 bg-navy-dark text-right">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Right block: descriptive layout text */}
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs text-red-400 font-bold tracking-wider block">سدهای راه رسیدن به ریجکت تحصیلی</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">چرا اکثر متقاضیان اپلای پشت سد آیلتس آکادمیک متوقف می‌شوند؟</h2>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                بر اساس تجربه ما روی بیش از هزار داوطلب، فرمت آکادمیک آزمون دارای پیچیدگی‌های استدلالی و زبانی است که دوره‌های عمومی و گپ زدن‌های اسپیکینگ سنتی هرگز پاسخگوی آن نیستند. عدم درک عمیق معیارهای نمره‌دهی تصحیح رایتینگ منجر به تکرار بیهوده هزینه‌های شرکت در آزمون می‌شود.
              </p>
            </div>

            {/* Left block: bento challenges items mapping */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">بلاتکلیفی و قفل شدن روی نمره رایتینگ ۶.۰ یا ۶.۵</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    بسیاری از داوطلبان ساختارهای پیشرفته کلامی گرامر و طوفان فکری منظم مقالات تسک ۲ را نمی‌دانند و در چرخه تکراری نمره رایتینگ گیر می‌کنند.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">ناهماهنگی شدید سطح فعلی با نمره هدف دانشگاه (Gap)</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    بدون ارزیابی تخصصی دقیق کامپیوتری، نمی‌دانید برای رسیدن به نمره ۷ چه درصدی از تست‌های ریدینگ و کدام پارامترهای گرامری را باید پوشش دهید.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">پراکندگی منابع و مطالعات نامنظم غیرمتمرکز</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    سردرگمی میان هزاران کتاب کپی لیسنینگ و ریدینگ بدون برنامه مربی مطالعاتی مدون که شما را به بیراهه می‌برد.
                  </p>
                </div>
              </div>

              <div className="p-5 bg-navy-card border-r-4 border-red-500 rounded-xl flex items-start gap-4">
                <div className="bg-red-500/10 text-red-400 p-2 rounded-lg shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-white mb-1">فرسودگی شدید ناشی از اضطراب ددلاین اپلای</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    انرژی ذهنی شما به دلیل استرس زمان بسته‌شدن پورتال‌های دانشگاه کاهش می‌یابد و این اضطراب مستقیماً روی اسپیکینگ شما تاثیر منفی می‌گذارد.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4 - OUR ACADEMIC METHOD */}
      <section className="py-20 bg-navy-deep border-t border-b border-white/5 relative">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">متدولوژی مهندسی معکوس نمره</span>
            <h2 className="text-3xl font-extrabold text-white">متدولوژی آمادگی تضمینی آکادمیک ما</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
              موفقیت علمی تصادفی نیست. ۵ گام طلایی ما شما را بدون استرس از نقطه فعلی به گانت کارنامه آیلتس هدایت می‌کند.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            
            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۱</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">ارزیابی آنلاین تشخیصی</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                تشخیص هوشمند کامپیوتری و پیدا کردن الگوهای پنهان خطای داوطلب در گرامر و ساختار رایتینگ.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 1: Diagnostic</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۲</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">آنالیز دقیق فواصل نمره</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                ترسیم ماتریکس فاصله نمره فعلی با هدف دانشگاه و کشور مقصد تا بدانید دقیقاً به چند تمرین رایتینگ نیاز دارید.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 2: Gap Analysis</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۳</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Milestone className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">برنامه مطالعاتی روزانه</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                تنظیم مِتُد هفتگی منطبق با گانت زمان‌بندی روزانه، روحیات شخصی و ظرفیت شغلی و پژوهشی شما.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 3: Study Plan</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۴</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">فیدبک مداوم اگزمینر</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                تصحیحات نامحدود رایتینگ زیر ۱۲ ساعت توسط مربی اول به همراه فیدبک‌های صوتی موثر در اپلیکیشن.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 4: Expert Feedback</div>
            </div>

            <div className="bg-navy-card p-6 rounded-2xl border border-white/5 relative hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl font-black text-champagne-gold/20 font-mono absolute top-4 left-4">۰۵</span>
              <div className="w-10 h-10 bg-navy-light rounded-lg flex items-center justify-center text-champagne-gold mb-6">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-white mb-2">تست شبیه‌سازی زنده</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                آزمون آزمایشی کامپیوتر کاملاً منطبق بر سنترهای رسمی آیلتس و تایید آمادگی نهایی شما قبل ثبت نام رسمی.
              </p>
              <div className="text-[10px] text-champagne-gold mt-4 font-mono font-bold">Step 5: Readiness Review</div>
            </div>

          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onStartAssessment}
              className="bg-transparent border-2 border-champagne-gold/40 text-champagne-light hover:border-champagne-gold hover:text-white px-8 py-3 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer"
            >
              شروع اولین ارزیابی تشخیصی (رایگان)
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 5 - SUITABLE PROGRAMS */}
      <section className="py-20 bg-navy-dark">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">دوره‌های پیشرفته تحصیلی</span>
            <h2 className="text-3xl font-extrabold text-white">برنامه‌های مربیگری تحصیلی متناسب با شرایط شما</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
              طراحی‌شده برای سه دسته داوطلبان با نیازهای گوناگون علمی. تمام برنامه‌ها بر پایه تعهد متقابل و پیش نمایش آزمون هستند.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {academicPrograms.map((prog, index) => (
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
                    <span className="text-[10px] text-gray-500 block mb-1">مخاطبین اصلی این دوره:</span>
                    <p className="text-xs text-gray-400 italic leading-relaxed">
                      {prog.target}
                    </p>
                  </div>

                  <div className="space-y-2.5 mb-8">
                    <span className="text-[11px] font-bold text-white block">ویژگی‌های طلایی این ماژول:</span>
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

      {/* SECTION 6 - SUCCESS EVIDENCE */}
      <section className="py-20 bg-navy-deep border-t border-b border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">اسناد افتخار و خروجی‌های واقعی</span>
            <h2 className="text-3xl font-extrabold text-white">از سست‌شدن تا اپلای موفق دانشگاه رویاها</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
              هیچ چیز باارزش‌تر از دیدن کارنامه موفقیت داوطلبان آکادمی ما در مهلت‌های چند هفته‌ای اپلای نیست.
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
                      <span className="text-[10px] text-champagne-gold font-medium block">{study.university}</span>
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
                    <span>ددلاین اپلای:</span>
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
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">پاسخ‌های گام‌به‌گام برای طوفان فکری</span>
            <h2 className="text-3xl font-extrabold text-white">سوالات متداول متقاضیان آیلتس آکادمیک</h2>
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
                      <div className="px-5 pb-5 pt-1 text-xs text-gray-400 leading-relaxed border-t border-white/5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Show More / Show Less Pagination Control for Academic FAQ */}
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

          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            فرصت پذیرش امسال دانشگاه را زنده نگاه دارید
          </h2>

          <p className="text-gray-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            هیچ راه میانبری جز شروع هدفمند و دقیق وجود ندارد. اولین ارزیابی دیجیتال تشخیصی ما را انجام دهید تا نقشه راه و نمره تخمینی قبولی شما را با تحلیل عیب‌یابی در اختیارتان قرار دهیم.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-10 py-4 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-2xl gold-glow cursor-pointer text-center"
            >
              ارزیابی دیجیتال Academic را شروع کن
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-8 py-4 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو جلسه حضوری یا تلفنی با منتور ارشد
            </button>
          </div>

          <div className="pt-6 font-mono text-[10px] text-slate-500">
            No risks • Secure SSL diagnosis data • Direct examiner SLA
          </div>

        </div>
      </section>

    </div>
  );
}
