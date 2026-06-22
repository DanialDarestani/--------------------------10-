import React from 'react';
import { 
  ArrowRight, 
  MapPin, 
  Search, 
  Target, 
  Settings, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  Calendar, 
  Clock, 
  ClipboardCheck, 
  HeartHandshake, 
  Layers, 
  TrendingUp, 
  MessageSquare,
  ChevronLeft
} from 'lucide-react';

interface HowItWorksPageProps {
  onBack: () => void;
  onStartAssessment: () => void;
  onBookConsult: () => void;
}

export default function HowItWorksPage({ onBack, onStartAssessment, onBookConsult }: HowItWorksPageProps) {
  return (
    <div className="font-sans text-right text-slate-100">
      
      {/* SECTION 1 - HERO */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-navy-dark">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-navy-light/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10 space-y-8">
          
          {/* Back Button */}
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-champagne-gold transition-colors font-bold cursor-pointer bg-navy-card/60 p-2.5 px-4 rounded-xl border border-white/5 active:scale-95 duration-150"
          >
            <ArrowRight className="w-4 h-4 ml-1" />
            بازگشت به صفحه اصلی آکادمی
          </button>

          {/* Luxury mini badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy-card border border-champagne-gold/30 rounded-full text-xs text-champagne-gold font-bold">
            <Layers className="w-4 h-4" />
            <span>متدولوژی آموزشی توسعه‌یافته بر اساس استانداردهای Cambridge</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
            مسیر کار از <span className="text-gradient bg-gradient-to-l from-champagne-gold via-champagne-light to-champagne-gold bg-clip-text text-transparent">ارزیابی هوشمند</span> تا آمادگی قطعی آزمون
          </h1>

          {/* Subheadline */}
          <p className="text-gray-400 text-sm md:text-base max-w-3xl leading-relaxed">
            یک مسیر شفاف، گام‌به‌گام و علمی برای پر کردن فاصله (Gap) نمره فعلی شما تا نمره درخواستی اگزمینر. در آکادمی عرفان دهقان، روند مطالعه به یک سیستم مهندسی شده تبدیل شده است که جای هیچ ابهام یا تکرار بیهوده‌ای باقی نمی‌گذارد.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-3.5 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-xl gold-glow cursor-pointer text-center"
            >
              شروع ارزیابی تشخیصی (رایگان)
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-6 py-3.5 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو مشاوره عمیق تلفنی دکترا و مهاجرت
            </button>
          </div>

          {/* Proof Strip */}
          <div className="pt-10 border-t border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-6 text-right">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block font-mono">STEP 1 TO 5</span>
              <span className="text-sm font-extrabold text-white">۵ مرحله مهندسی مجدد</span>
              <p className="text-[11px] text-gray-400">از تشخیص اولیه تا رصد شب امتحان</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block font-mono">FEEDBACK SLA</span>
              <span className="text-sm font-extrabold text-white">بازخورد زیر ۱۲ ساعت</span>
              <p className="text-[11px] text-gray-400">تصحیح روزانه متون توسط منتور</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block font-mono">SIMULATION</span>
              <span className="text-sm font-extrabold text-white">سامانه Mock کامپیوتری</span>
              <p className="text-[11px] text-gray-400">مشابه آزمون‌های سنتر اصلی ایرسافام/دین و دانش</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-500 block font-mono">GUARANTEE</span>
              <span className="text-sm font-extrabold text-white">تضمین کتبی مسیر</span>
              <p className="text-[11px] text-gray-400">اگر به سطح آمادگی توافق‌شده نرسیدید</p>
            </div>
          </div>

        </div>
      </section>

      {/* DETAILED TIMELINE - STEP BY STEP PROCESS */}
      <section className="py-20 bg-navy-deep relative border-t border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block font-mono">HOW WE DELIVER RESULT</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">مکانیزم عملکرد آکادمی: تفکیک ۵ مرحله‌ای</h2>
          </div>

          <div className="relative border-r-2 border-white/5 md:border-r-0 md:before:absolute md:before:top-0 md:before:bottom-0 md:before:left-1/2 md:before:w-0.5 md:before:bg-white/5 md:mr-4 md:mr-0 space-y-12">
            
            {/* STEP 1: ASSESSMENT */}
            <div className="relative md:flex items-center justify-between md:gap-12 group">
              <div className="absolute right-[-11px] md:right-auto md:left-1/2 md:-translate-x-1/2 top-1.5 w-5 h-5 bg-navy-dark border-2 border-champagne-gold rounded-full z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-champagne-gold rounded-full" />
              </div>

              {/* Right panel */}
              <div className="md:w-1/2 md:pl-10 space-y-3 pr-6 md:pr-0">
                <span className="text-[10px] text-champagne-gold font-mono font-bold">STEP 01 — START</span>
                <h3 className="text-lg font-black text-white group-hover:text-champagne-gold transition-colors">بررسی اولیه هدف و سنجش دقیق سطح</h3>
                <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  شروع فرآیند ما از ارزیابی دیجیتال است. بدون حدس و گمان سنتی، ساعت آزاد کاری شما، انگیزه اپلای تحصیلی یا مهاجرت، ددلاین زمانی نهایی پرونده و میزان آشنایی ذهنی شما با قالب آیلتس را دریافت می‌کنیم تا تصویری شفاف از پتانسیل شما ترسیم کنیم.
                </p>
                <div className="bg-navy-dark/40 p-4.5 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-champagne-light">
                    <ClipboardCheck className="w-4 h-4 text-champagne-gold" />
                    <span>بررسی نیازمندی علمی دانشگاه مقصد</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-champagne-light">
                    <Search className="w-4 h-4 text-champagne-gold" />
                    <span>تعیین موقعیت دقیق پایه زبانی در آغاز آزمون</span>
                  </div>
                </div>
              </div>

              {/* Left space holder */}
              <div className="hidden md:block md:w-1/2 font-mono text-[90px] text-white/5 select-none font-black text-left pr-10">01</div>
            </div>

            {/* STEP 2: DIAGNOSIS */}
            <div className="relative md:flex items-center justify-between md:gap-12 group md:flex-row-reverse">
              <div className="absolute right-[-11px] md:right-auto md:left-1/2 md:-translate-x-1/2 top-1.5 w-5 h-5 bg-navy-dark border-2 border-champagne-gold rounded-full z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-champagne-gold rounded-full" />
              </div>

              {/* Left panel (visualized on right side due to rev) */}
              <div className="md:w-1/2 md:pr-10 space-y-3 pr-6 md:pr-0">
                <span className="text-[10px] text-champagne-gold font-mono font-bold">STEP 02 — DIAGNOSIS</span>
                <h3 className="text-lg font-black text-white group-hover:text-champagne-gold transition-colors">عیب‌یابی پیشرفته و سنجش فواصل نمره</h3>
                <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  در این فاز فاصله (Gap) واقعی نمره فعلی شما با نمره درخواستی سازمان مهاجرت یا دانشگاه محاسبه می‌گردد. خطاهای سیستماتیک شما در گرامر رایتینگ یا لکنت ساختاری اسپیکینگ کشف شده و مهارت‌های نمره‌ساز در اولویت بالاتری قرار می‌گیرند.
                </p>
                <div className="bg-navy-dark/40 p-4.5 rounded-xl border border-white/5">
                  <p className="text-xs text-gray-300">
                    پس از خروج از فاز عیب‌یابی تشخیصی، نمره واقعی شما پیش‌بینی شده و گانت دقیق مایلستون‌ها مشخص می‌گردد.
                  </p>
                  <button 
                    onClick={onStartAssessment}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] text-champagne-gold font-bold hover:underline cursor-pointer"
                  >
                    همین حالا عارضه یابی دیجیتال را فعال کن
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="hidden md:block md:w-1/2 font-mono text-[90px] text-white/5 select-none font-black text-right pl-10">02</div>
            </div>

            {/* STEP 3: PERSONALIZED PLAN */}
            <div className="relative md:flex items-center justify-between md:gap-12 group">
              <div className="absolute right-[-11px] md:right-auto md:left-1/2 md:-translate-x-1/2 top-1.5 w-5 h-5 bg-navy-dark border-2 border-champagne-gold rounded-full z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-champagne-gold rounded-full" />
              </div>

              <div className="md:w-1/2 md:pl-10 space-y-3 pr-6 md:pr-0">
                <span className="text-[10px] text-champagne-gold font-mono font-bold">STEP 03 — ARCHITECTING</span>
                <h3 className="text-lg font-black text-white group-hover:text-champagne-gold transition-colors">طراحی تخصصی نقشه مهارتی الگوها</h3>
                <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  هر داوطلب روحیات، ظرفیت خستگی روزافزون روزانه و مهلتی ویژه دارد. نقشه مهارتی شخصی شما روزبه‌روز تنظیم شده و بر اساس پر تکرارترین الگوهای اگزمینرهای کمبریج بهینه‌سازی می‌شود. شما دقیقاً می‌دانید امروز کدام صفحه را باید ورق زده یا بنویسید.
                </p>
                <div className="bg-navy-dark/40 p-4.5 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <Calendar className="w-4 h-4 text-champagne-gold" />
                    <span>برنامه‌ریزی بر اساس ظرفیت مشغله کاری یا تحقیقاتی شما</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-300">
                    <Clock className="w-4 h-4 text-champagne-gold" />
                    <span>تعیین بودجه‌بندی ساعاتی بدون اتلاف وقت</span>
                  </div>
                </div>
              </div>

              <div className="hidden md:block md:w-1/2 font-mono text-[90px] text-white/5 select-none font-black text-left pr-10">03</div>
            </div>

            {/* STEP 4: GUIDED PRACTICE */}
            <div className="relative md:flex items-center justify-between md:gap-12 group md:flex-row-reverse">
              <div className="absolute right-[-11px] md:right-auto md:left-1/2 md:-translate-x-1/2 top-1.5 w-5 h-5 bg-navy-dark border-2 border-champagne-gold rounded-full z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-champagne-gold rounded-full" />
              </div>

              <div className="md:w-1/2 md:pr-10 space-y-3 pr-6 md:pr-0">
                <span className="text-[10px] text-champagne-gold font-mono font-bold">STEP 04 — DRILLS & FEEDBACK</span>
                <h3 className="text-lg font-black text-white group-hover:text-champagne-gold transition-colors">مربیگری عملی فشرده و تحلیل دقیق صوتی خط‌به‌خط</h3>
                <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  این گام طلایی تفاوت اصلی ما با دیگران است. هر نامه‌ای که در رایتینگ می‌نویسید یا صوتی که به صورت پادکست مخابره می‌کنید، توسط منتور ارشد و حرفه‌ای آکادمی زیر ۱۲ ساعت تصحیح اساسی می‌شود. با دریافت ویس‌های توضیحی خط‌به‌خط، فوراً گره‌های ذهنی خود در نگارش رایتینگ را برطرف می‌کنید.
                </p>
                <div className="bg-navy-dark/40 p-4.5 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-champagne-light">
                    <MessageSquare className="w-4 h-4 text-champagne-gold" />
                    <span>فیدبک صوتی بر اساس تلفظ، روان سخنوری و کوهرنس</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-champagne-light">
                    <Award className="w-4 h-4 text-champagne-gold" />
                    <span>بررسی قالب نامه‌نگاری و رایتینگ آکادمیک تسک ۲</span>
                  </div>
                </div>
              </div>

              <div className="hidden md:block md:w-1/2 font-mono text-[90px] text-white/5 select-none font-black text-right pl-10">04</div>
            </div>

            {/* STEP 5: READINESS */}
            <div className="relative md:flex items-center justify-between md:gap-12 group">
              <div className="absolute right-[-11px] md:right-auto md:left-1/2 md:-translate-x-1/2 top-1.5 w-5 h-5 bg-navy-dark border-2 border-champagne-gold rounded-full z-10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-champagne-gold rounded-full" />
              </div>

              <div className="md:w-1/2 md:pl-10 space-y-3 pr-6 md:pr-0">
                <span className="text-[10px] text-champagne-gold font-mono font-bold">STEP 05 — THE EXAM Sim</span>
                <h3 className="text-lg font-black text-white group-hover:text-champagne-gold transition-colors">آزمون شبیه‌ساز رسمی و تایید نهایی کیفیت</h3>
                <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  قبل از پرداخت نهایی هزینه‌های دلاری سنگین جهت شرکت در آزمون رسمی آیلتس، در سامانه کامپیوتری کاملاً اختصاصی ما (شبیه‌ساز رسمی CBT با پایش دقیق دغدغه‌های زمانی) شرکت می‌کنید. تاییدیه نهایی مربیگری مشخص می‌کند که شما برای کسب باند قطعی آماده‌اید.
                </p>
                <div className="bg-navy-dark/40 p-4.5 rounded-xl border border-white/5">
                  <p className="text-xs text-gray-300">
                    با تکیه بر این کنترل کیفیت نهایی، با آرامش خیال و بدون استرس در آزمون سنتر اصلی حضور می‌یابید.
                  </p>
                  <button 
                    onClick={onBookConsult}
                    className="mt-3 inline-flex items-center gap-1.5 text-[10px] text-champagne-gold font-bold hover:underline cursor-pointer"
                  >
                    رزرو جلسه و مشاوره نهایی با مربی
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="hidden md:block md:w-1/2 font-mono text-[90px] text-white/5 select-none font-black text-left pr-10">05</div>
            </div>

          </div>

        </div>
      </section>

      {/* WHY THIS METODOLOGY WORKS */}
      <section className="py-20 bg-navy-dark border-t border-b border-white/5 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block font-mono">SCIENTIFIC ACCURACY</span>
            <h2 className="text-3xl font-extrabold text-white">چرا متد مربیگری عرفان دهقان به هدف می‌رسد؟</h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-xl mx-auto">
              تفاوت اصلی دوره‌های سنتی عمومی با سیستم عارضه‌یابی ما چیست؟ پاسخ در ۴ تکیه‌گاه اصیل نهفته است.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right">
            
            <div className="p-6 bg-navy-card border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-all duration-300">
              <div className="w-10 h-10 bg-navy-light rounded-xl flex items-center justify-center text-champagne-gold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white">حذف حدس و گمان سنتی (بسترسازی شفاف)</h3>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                دیگر لازم نیست حدس بزنید چرا نمره‌تان ارتقا پیدا نمی‌کند. سیستم تصحیح مربی خطاهای شما را بر اساس چارت دقیق معیار سنجش اگزمینر بر ملا می‌کند. کل فرآیند بر پایه آمار و مایلستون‌های منطقی جلو می‌رود.
              </p>
            </div>

            <div className="p-6 bg-navy-card border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-all duration-300">
              <div className="w-10 h-10 bg-navy-light rounded-xl flex items-center justify-center text-champagne-gold">
                <Settings className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white">شخصی‌سازی غیر فرمالیته ابزارها</h3>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                بسیاری از پکیج‌های ضبط‌شده یکسان را به همه می‌فروشند. اما در متد عرفان دهقان، تمرینات و تکالیف شما هر روز بر اساس روند رشد خودتان تغییر می‌کند. اگر مربی ببیند سرعت نگارش شما در تسک ۱ بالا رفته، فوراً سناریوی رایتینگ جدیدی برایتان کامپایل می‌کند.
              </p>
            </div>

            <div className="p-6 bg-navy-card border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-all duration-300">
              <div className="w-10 h-10 bg-navy-light rounded-xl flex items-center justify-center text-champagne-gold">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white">منتورینگ زنده و بازخوردهای استراتژیک</h3>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                ما معتقدیم کلاس‌های گروهی شلوغ فرصت کافی برای عارضه‌یابی به افراد نمی‌دهد. فیدبک‌های صوتی و مکتوب فشرده، مسیر ارتقای مهارت اسپیکینگ و رایتینگ را ده برابر پرسرعت‌تر می‌کند. ارتباط صوتی مستقیم با مربی بزرگترین کلید پیشرفت است.
              </p>
            </div>

            <div className="p-6 bg-navy-card border border-white/5 rounded-2xl space-y-4 hover:border-champagne-gold/30 transition-all duration-300">
              <div className="w-10 h-10 bg-navy-light rounded-xl flex items-center justify-center text-champagne-gold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-white">تمرکز مطلق بر نتیجه و پایش کارنامه</h3>
              <p className="text-xs text-gray-400 leading-relaxed text-justify">
                هدف نهایی ما تدریس کل ادبیات نیست، هدف ما گذر مطمئن شما از سد آزمون بین‌المللی است. از فرمول‌های طلایی نگارشی گرفته تا واژگان پیشرفته موضوعی (Lexical Resource)، تمام محتواها جهت ضربه نهایی به Band Score هدف چیده شده‌اند.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTIONS */}
      <section className="py-20 bg-gradient-to-l from-navy-deep to-navy-dark text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-4xl relative z-10 space-y-6">
          <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block font-sans">تعهد کامل و گام آخر</span>
          
          <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
            فرآیند مهندسی شده آمادگی آیلتس را لمس کنید
          </h2>

          <p className="text-gray-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            تفاوت اصلی کسانی که چندین بار در آزمون مردود می‌شوند با کسانی که در اولین برخورد اپلای دانشگاه خود را جشن می‌گیرند، در داشتن متد است. همین حالا با ارزیابی مقدماتی خود اولین قدم اصیل را بردارید.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-10 py-4 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-2xl gold-glow cursor-pointer text-center animate-pulse"
            >
              شروع ارزیابی تشخیصی اولیه
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-8 py-4 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              قرار ملاقات تلفنی با مربی ارشد
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
