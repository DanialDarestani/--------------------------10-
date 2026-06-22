import { Compass, GraduationCap, Globe, RefreshCcw, CheckCircle, ChevronLeft } from 'lucide-react';
import { IELTSPath } from '../types';

interface PathSelectorProps {
  onSelectPath: (path: 'academic' | 'general' | 'retake') => void;
  onTrack: (type: 'pathAcademic' | 'pathGeneral' | 'pathRetake') => void;
}

export default function PathSelector({ onSelectPath, onTrack }: PathSelectorProps) {

  const paths: IELTSPath[] = [
    {
      id: 'academic',
      title: 'آکادمیک | Academic',
      subtitle: 'مخصوص اپلای تحصیلی و دانشگاه‌های معتبر بین‌المللی',
      badge: 'پذیرش تحصیلی',
      description: 'مناسب متقاضیانی که نیازمند اثبات مهارت های زبانی در محیط های تحصیلی و آکادمیک هستند.',
      painPoint: 'زمان محدود برای اپلای دانشگاه و دشواری شدید در Writing تسک ۱ آکادمیک و ساختارهای فشرده Reading آکادمیک و مصاحبه آزمون',
      audience: 'متقاضیان تحصیل در مقاطع کارشناسی, ارشد، دکترا و پزشکی خارج از کشور',
      coreFocus: [
        'برنامه منسجم و شخصی‌سازی شده متناسب با ددلاین شما',
        'تحلیل دقیق گراف‌ها، نمودارهای میله‌ای و پروسه‌ها',
        'تکنیک‌های خواندن سریع متون علمی آکادمیک جهت زمان‌بندی Reading',
        'پارافریز نویسی و آکادمیک کردن دایره لغات سطح بالا',
        'آموزش تکنیک های موفقیت در Speaking آیلتس'
      ],
      cta: 'بررسی مسیر Academic'
    },
    {
      id: 'general',
      title: 'جنرال | General',
      subtitle: 'مخصوص مهاجرت، کار و دریافت اقامت دائم کشورهای هدف',
      badge: 'کاربرد اقامتی و مهاجرت',
      description: 'مناسب متقاضیانی که سرعت عمل بالا در لیسنینگ و لحن متغیر Writing تسک ۱ (نامه‌نگاری رسمی/دوستانه) معیار موفقیت آنهاست.',
      painPoint: 'زمان محدود برای ارائه آیلتس به سفارت خانه کشور هدف و عدم تطابق لغات غیررسمی و تسلط ناکافی بر تنوع قالب نامه‌ها',
      audience: 'متقاضیان سیستم‌های اکسپرس اینتری کانادا، اسکیل ورکر استرالیا و دریافت جاب‌آفر',
      coreFocus: [
        'برنامه منسجم و شخصی‌سازی شده متناسب با ددلاین شما',
        'نامه‌نگاری اصولی جنرال با تکیه بر ساختاردهی و لحن‌های گوناگون',
        'ریدینگ جنرال (تطابق سریع آگهی‌ها و کاتالوگ‌های روزمره)',
        'افزایش روانی در گفتگوهای تعاملی فرودگاهی، شغلی و سفر'
      ],
      cta: 'بررسی مسیر General'
    },
    {
      id: 'retake',
      title: 'ریتیک | Retake Strategy',
      subtitle: 'مخصوص کسانی که قبلاً آزمون داده‌اند ولی در یک یا دو مهارت گره خورده‌اند',
      badge: 'عبور سریع از سقف نمره قبلی',
      description: 'مناسب متقاضیانی که معمولاً در رایتینگ یا اسپیکینگ روی نمره ۵.۵ یا ۶ گیر کرده‌اند و ددلاین نزدیک دارند.',
      painPoint: 'تکرار مکرر اشتباهات گذشته و فرسودگی ذهنی ناشی از عدم ارتقا نمره',
      audience: 'داوطلبانی که کارنامه قبلی دارند و صرفاً نیاز به رفع اشکال فشرده یک مهارت خاص دارند',
      coreFocus: [
        'تحلیل موشکافانه کارنامه قبلی جهت پیدا کردن گره کور ذهنی',
        'تمرکز کامل بر چگونگی تصحیح بر اساس معیارهای چهارگانه اگزمینری',
        'برنامه‌ریزی فشرده بازخوردمحور در قالب تسک خلاقانه خلاصه کارنامه'
      ],
      cta: 'بررسی مسیر Retake'
    }
  ];

  const handlePathSelect = (id: 'academic' | 'general' | 'retake') => {
    if (id === 'academic') onTrack('pathAcademic');
    if (id === 'general') onTrack('pathGeneral');
    if (id === 'retake') onTrack('pathRetake');
    onSelectPath(id);
  };

  return (
    <section id="path-selector-section" className="py-24 bg-navy-dark font-sans relative text-right overflow-hidden">
      {/* Premium Background Image Layer - Direct reference to your uploaded Path-Selector-Background-Desktop and Path-Selector-Background-Mobile */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <picture>
          <source media="(min-width: 768px)" srcSet="/Path-Selector-Background-Desktop.jpeg" />
          <img 
            src="/Path-Selector-Background-Mobile.jpeg" 
            alt="IELTS Premium Coaching Atmosphere"
            className="w-full h-full object-cover opacity-[0.65] filter brightness-[0.8] contrast-[1.1]"
            referrerPolicy="no-referrer"
          />
        </picture>
        {/* Compressed boundary blending gradients to keep the main artwork sharp and fully visible in the center */}
        <div className="absolute top-0 left-0 right-0 h-54 bg-gradient-to-b from-navy-dark to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy-dark to-transparent" />
        <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-navy-dark to-transparent opacity-50" />
        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-navy-dark to-transparent opacity-50" />
        {/* Minimal elegant warm glow reflecting from the golden portal */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-champagne-gold/10 via-transparent to-transparent opacity-30" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        
        {/* Header Title */}
        <div className="text-center space-y-3 mb-16">
          <div className="text-xs text-champagne-gold font-bold uppercase tracking-wider">نقشه راه هدفمند براساس نیاز دقیق شما</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">مسیر هوشمند آیلتس خودت را انتخاب کن</h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
            موفقیت در آیلتس منوط به انتخاب آگاهانه مسیر درست است. کدام هدف مناسب آینده توست؟
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {paths.map((path) => (
            <div
              key={path.id}
              onClick={() => handlePathSelect(path.id)}
              className="bg-navy-card/70 backdrop-blur-xl rounded-2xl border-2 border-white/5 hover:border-champagne-gold/60 p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 cursor-pointer gold-glow-hover relative group h-full"
            >
              <div>
                {/* Upper Badge */}
                <span className="inline-block bg-navy-light text-champagne-gold border border-champagne-gold/20 text-[10px] font-bold px-3 py-1 rounded-full mb-4">
                  {path.badge}
                </span>

                {/* Vector icon branding */}
                <div className="absolute top-6 left-6 text-champagne-gold/10 group-hover:text-champagne-gold/20 transition-all duration-300">
                  {path.id === 'academic' && <GraduationCap className="w-16 h-16" />}
                  {path.id === 'general' && <Globe className="w-16 h-16" />}
                  {path.id === 'retake' && <RefreshCcw className="w-16 h-16" />}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-champagne-light transition-all">
                  {path.title}
                </h3>
                
                <p className="text-xs text-champagne-gold/80 font-medium mb-4 leading-relaxed">
                  {path.subtitle}
                </p>

                <p className="text-gray-400 text-xs leading-relaxed mb-6">
                  {path.description}
                </p>

                {/* Key Pain Point representation */}
                <div className="bg-navy-dark/40 border-r-2 border-red-400 p-3 rounded-lg mb-6 text-xs text-gray-300">
                  <span className="font-bold text-red-400 block mb-1">دغدغه اصلی متقاضی این مسیر:</span>
                  {path.painPoint}
                </div>

                {/* Focus List */}
                <div className="space-y-2.5 mb-6">
                  <span className="text-[11px] font-bold text-champagne-light block">تغییرات کلیدی در آموزش ما:</span>
                  {path.coreFocus.map((f, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                      <CheckCircle className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botton CTA link styling */}
              <div className="border-t border-white/5 pt-4 mt-6">
                <button
                  type="button"
                  className="w-full bg-navy-light/50 text-champagne-light group-hover:bg-champagne-gold group-hover:text-navy-dark transition-all duration-300 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {path.cta}
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
