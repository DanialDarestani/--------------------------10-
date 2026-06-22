import { useState, useEffect } from 'react';
import { BookOpen, PenTool, MessageSquare, Compass, Shield, HelpCircle, ChevronLeft, Calculator } from 'lucide-react';
import { Program } from '../types';

interface ProgramsOverviewProps {
  onStartAssessment: () => void;
  onTrack: (type: 'programDetails') => void;
}

export default function ProgramsOverview({ onStartAssessment, onTrack }: ProgramsOverviewProps) {
  const [selectedProgram, setSelectedProgram] = useState<string>('full');
  
  // Settings for interactive instant quote calculator
  const [format] = useState<'vip'>('vip');
  const [sessions, setSessions] = useState<number>(10);

  const programs: Program[] = [
    {
      id: 'full',
      title: 'دوره جامع آیلتس | Full Course',
      duration: 'منعطف براساس نیاز شما',
      targetAudience: 'متقاضیانی که می‌خواهند هر ۴ مهارت آیلتس را همزمان و ساختاری از سطح Intermediate تا نمره هدف آماده کنند.',
      features: [
        'تعداد جلسه حضوری یا آنلاین بسته به نیاز و نمره هدف شما',
        'تصحیح نامحدود رایتینگ و فیدبک اسپیکینگ تا روز آزمون اصلی',
        'پلنر اختصاصی مطالعه روزانه و آموزش استراتژی های حل سوالات',
        'فرآیند شبیه‌ساز (Mock) کامپیوتری و کاغذی با تصحیح اگزمینر',
        'بررسی انواع سوالات پرکاربرد بخش های مختلف آیلتس',
        'شامل دوره تخصصی Reading',
        'شامل دوره تخصصی Listening',
        'شامل دوره تخصصی Speaking',
        'شامل دوره تخصصی Writing'
      ],
      highlight: 'جامع‌ترین و پرفروش‌ترین برنامه آکادمی',
      priceEstimate: 'پایه از ۶.۹ میلیون تومان',
      vipPricePerSession: 1190000,
      groupPricePerSession: 890000,
      minSessions: 10,
      maxSessions: 100,
      defaultSessions: 10,
    },
    {
      id: 'Pre-IELTS',
      title: 'دوره Pre-IETLS',
      duration: 'منعطف براساس نیاز شما',
      targetAudience: 'ویژه داوطلبانی که سطح زبانی کافی برای شرکت در دور های تخصصی آیلتس را ندارند و ابتدا نیاز به تقویت پایه زبانی دارند.',
      features: [
        'ساخت زیربنا گرامری لازم',
        'گسترش دایره واژگان عمومی و موضوعی',
        'تقویت مهارت شنیداری و درک مطلب مقدماتی',
        'غلبه بر ترس صحبت کردن',
        'آموزش استراتژی های خواندن متون',
        'آموزش نحوه نوشتن متن های مختلف',
        'آشنایی تدریجی با فرمت آزمون آیلتس',
        'اصلاح تلفظ و لهجه'
      ],
      highlight: 'دوره پیشنیاز برای شرکت در دوره های تخصصی',
      priceEstimate: 'پایه از ۳.۵ میلیون تومان',
      vipPricePerSession: 1190000,
      groupPricePerSession: 890000,
      minSessions: 10,
      maxSessions: 100,
      defaultSessions: 10,
    },
    {
      id: 'writing',
      title: 'دوره تخصصی رایتینگ آیلتس | Writing Course',
      duration: '۱ تا ۲ ترم (منعطف)',
      targetAudience: 'ویژه داوطلبانی که قصد تقویت نمره رایتینگ آیلتس خود را برای رسیدن به نمرات +7.5 دارند.',
      features: [
        'آشنایی دقیق با معیار های نمره‌دهی رایتینگ آیلتس',
        'آموزش ساختارهای صحیح تسک های آیلتس',
        'آموزش نحوه توسعه ایده ها و استدلال نویسی',
        'تمرکز بر Cohesion و Coherence',
        'تقویت دایره واؤگان آکادمیک',
        'بهبود گرامر کاربردی برای رایتینگ آیلتس',
        'تصحیح دقیق و فیدبک شخصی‌سازی شده'
      ],
      highlight: 'تسلط کامل بر نحوه نوشتن گزارش, نامه و مقاله با رویکرد آیلتس',
      priceEstimate: 'پایه از ۳.۵ میلیون تومان',
      vipPricePerSession: 1190000,
      groupPricePerSession: 890000,
      minSessions: 10,
      maxSessions: 20,
      defaultSessions: 10,
    },
    {
      id: 'speaking',
      title: 'دوره تخصصی اسپیکینگ آیلتس | Speaking Course',
      duration: '۱ تا ۲ ترم (منعطف)',
      targetAudience: 'ویژه داوطلبانی که قصد تقویت نمره اسپیکینگ آیلتس خود را برای رسیدن به نمرات +7.5 دارند.',
      features: [
        'آشنایی کامل با اسپیکینگ آیلتس',
        'تحلیل معیار های نمره‌دهی',
        'تقویت Fluency و Accuracy',
        'تقویت واؤگان کاربردی در مکالمه',
        '(Pronunciation)تمرین تلفظ و وضوح گفتار',
        'شبیه‌سازی مصاحبه واقعی آیلتس',
        'فیدبک دقیق و شخصی‌سازی شده اسپیکینگ',
        'آموزش استراتژی پاسخگویی تک تک سوالات آیلتس'
      ],
      highlight: 'افزایش دقت و سرعت در پاسخگویی به سوالات مصاحبه آیلتس',
      priceEstimate: 'پایه از ۲.۹ میلیون تومان',
      vipPricePerSession: 1190000,
      groupPricePerSession: 890000,
      minSessions: 10,
      maxSessions: 20,
      defaultSessions: 10,
    },
    {
      id: 'Reading',
      title: 'دوره تخصصی ریدینگ آیلتس | Reading Course',
      duration: '۱ تا ۲ ترم (منعطف)',
      targetAudience: 'ویژه داوطلبانی که قصد تقویت نمره ریدینگ آیلتس خود را برای رسیدن به نمرات +7.5 دارند.',
      features: [
        'آشنایی کامل با ساختار Reading آیلتس',
        'آموزش استراتژی های پاسخدهی به انواع سوالات',
        'آموزش مدیریت زمان بخش Reading',
        'تحلیل ساختار متون آکادمیک و جنرال',
        'آموزش تشخیص Paraphase در سوالات',
        'تحلیل دقیق پاسخ ها و ریشه‌یابی خطاها',
        'تقویت مهارت های لازم برای متن های Reading آیلتس',
        'تمرین با سوالات واقعی آزمون'
      ],
      highlight: 'تبدیل ریدینگ شما از نقطه ضعف به نقطه قوت',
      priceEstimate: 'پایه از ۴.۲ میلیون تومان',
      vipPricePerSession: 1190000,
      groupPricePerSession: 890000,
      minSessions: 10,
      maxSessions: 20,
      defaultSessions: 10,
    },
    {
      id: 'Listening',
      title: 'دوره تخصصی لیسنینگ آیلتس | Listening Course',
      duration: '۱ تا ۲ ترم (منعطف)',
      targetAudience: 'ویژه داوطلبانی که قصد تقویت نمره لیسنینگ آیلتس خود را برای رسیدن به نمرات +7.5 دارند.',
      features: [
        'آشنایی کامل با ساختار آزمون Listening',
        'آموزش استراتژی های پاسخدهی به انواع سوالات Listening',
        'تقویت مهارت پیشبینی پاسخ ها(Prediction)',
        'تمرین تمرکز و دنبال کردن جریان مکالمه',
        'تقویت دایره واژگان شنیداری',
        'تمرین انواع لهجه های رایج',
        'تمرین با فایل های صوتی واقعی آیلتس',
        'تحلیل دقیق پاسخ ها و ریشه‌یابی خطا ها'
      ],
      highlight: 'تشخیص دقیق پاسخ ها بدون از دست دادن حتی یک سوال',
      priceEstimate: 'پایه از ۴.۲ میلیون تومان',
      vipPricePerSession: 1190000,
      groupPricePerSession: 890000,
      minSessions: 10,
      maxSessions: 20,
      defaultSessions: 10,
    }
  ];

  const currentProg = programs.find(p => p.id === selectedProgram) || programs[0];

  // Sync sessions when selected program changes
  useEffect(() => {
    setSessions(currentProg.defaultSessions);
  }, [selectedProgram]);

  // Price estimate calculation based on user selection in real-time
  const calculateTotalValueEst = () => {
    const basePrice = format === 'vip' ? currentProg.vipPricePerSession : currentProg.groupPricePerSession;
    const total = basePrice * sessions;
    const Millions = total / 1000000;
    return Millions.toLocaleString('fa-IR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  };

  const getProgramIcon = (id: string) => {
    switch (id) {
      case 'full':
        return <BookOpen className="w-4 h-4" />;
      case 'Pre-IELTS':
        return <BookOpen className="w-4 h-4 text-emerald-400" />;
      case 'writing':
        return <PenTool className="w-4 h-4" />;
      case 'speaking':
        return <MessageSquare className="w-4 h-4" />;
      case 'Reading':
        return <Compass className="w-4 h-4 text-sky-400" />;
      case 'Listening':
        return <Compass className="w-4 h-4 text-amber-400" />;
      default:
        return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <section id="programs-section" className="py-20 bg-navy-dark font-sans relative text-right">
      <div className="absolute bottom-1/4 right-1/3 w-[350px] h-[350px] bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        
        {/* Header Title */}
        <div className="text-center space-y-3 mb-16">
          <div className="text-xs text-champagne-gold font-bold uppercase tracking-wider">سرویس‌های منحصربه‌فرد با راندمان تضمینی</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">جزئیات برنامه‌های تخصصی تدریس آیلتس</h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
            تمرکز روی ضعف‌های فردی بجای کلاس‌های شلوغ. برنامه خود را گزینش کنید و فرآیند را هوشمند پیش ببرید.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Program Selectors list (4 column) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs text-gray-400 font-bold block mb-1">یک برنامه را انتخاب کنید:</span>
            {programs.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedProgram(p.id);
                  onTrack('programDetails');
                }}
                className={`w-full text-right p-4 rounded-xl border transition-all duration-300 flex items-start gap-3 cursor-pointer relative overflow-hidden ${
                  selectedProgram === p.id 
                    ? 'bg-navy-card border-champagne-gold text-white gold-glow' 
                    : 'bg-navy-card/40 border-white/5 text-gray-400 hover:border-white/10 hover:text-gray-200'
                }`}
              >
                <div className={`p-2 rounded-lg mt-0.5 transition-colors ${
                  selectedProgram === p.id ? 'bg-champagne-gold text-navy-dark' : 'bg-navy-light text-champagne-gold'
                }`}>
                  {getProgramIcon(p.id)}
                </div>

                <div className="space-y-1 truncate">
                  <span className="text-xs text-champagne-gold block font-mono text-[9px]">{p.duration}</span>
                  <div className="text-xs md:text-sm font-bold">{p.title.split('|')[0]}</div>
                </div>

                {selectedProgram === p.id && (
                  <div className="absolute bottom-0 left-0 top-0 w-1 bg-champagne-gold" />
                )}
              </button>
            ))}
          </div>

          {/* Program Detailed Specs displaying card (8 column) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-navy-card rounded-2xl border-2 border-champagne-gold/20 p-6 md:p-8 space-y-6 relative gold-glow">
              <span className="absolute top-6 left-6 text-[10px] bg-champagne-gold/10 text-champagne-gold px-2.5 py-1 rounded border border-champagne-gold/20 font-bold uppercase hidden sm:inline-block">
                {currentProg.highlight}
              </span>

              <div className="space-y-1">
                <span className="text-xs text-champagne-gold font-bold">معرفی برنامه پیشرفته:</span>
                <h3 className="text-xl md:text-2xl font-bold text-white">{currentProg.title}</h3>
              </div>

              <p className="text-gray-300 text-xs md:text-sm leading-relaxed text-justify bg-navy-dark/40 p-4 rounded-xl border border-white/5">
                {currentProg.targetAudience}
              </p>

              {/* Feature Bullet checkmark list */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-champagne-light block">منشور و ویژگی‌های اصلی این برنامه تخصصی:</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-300">
                  {currentProg.features.map((feat, index) => (
                    <div key={index} className="flex items-start gap-2 bg-navy-dark/70 p-3 rounded-lg border border-white/5">
                      <Shield className="w-4.5 h-4.5 text-champagne-gold shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calculator Panel inside programs - High Interactivity! */}
              <div className="bg-navy-dark/50 p-4 rounded-xl border border-champagne-gold/20 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-champagne-gold pb-2 border-b border-white/5">
                  <Calculator className="w-4 h-4 animate-pulse" />
                  <span>برآورد بهینه و شخصی‌سازی هزینه فرآیند آموزشی:</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Package Selector */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-gray-400 block mb-1">ماژول مربیگری:</span>
                    <div className="bg-champagne-gold/10 border border-champagne-gold/30 text-champagne-gold px-3.5 py-2 rounded-xl text-center text-[11px] font-black font-sans shadow-inner">
                      VIP خصوصی
                    </div>
                  </div>

                  {/* Sessions range slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-gray-400">
                      <span>تعداد جلسات:</span>
                      <span className="font-mono text-champagne-gold font-bold">{sessions} جلسه</span>
                    </div>
                    <input
                      type="range"
                      min={currentProg.minSessions}
                      max={currentProg.maxSessions}
                      step="1"
                      value={sessions}
                      onChange={(e) => setSessions(parseInt(e.target.value))}
                      className="w-full h-1 bg-navy-light rounded appearance-none cursor-pointer accent-champagne-gold"
                    />
                    <div className="flex justify-between text-[8px] text-gray-500 font-mono mt-0.5" dir="rtl">
                      <span>{currentProg.minSessions} جلسه (حداقل)</span>
                      <span>{currentProg.maxSessions} جلسه (حداکثر)</span>
                    </div>
                  </div>
                </div>

                {/* Final Quote Result summary */}
                <div className="bg-navy-card/90 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-gray-400 block">برآورد تخمینی هزینه (با تخفیف این هفته):</span>
                    <span className="text-xs text-gray-400 font-semibold text-emerald-400/80">شامل تصحیح روزانه و پلنر استراتژیک تخصصی</span>
                  </div>
                  <div className="text-left">
                    <span className="text-xl font-black font-mono text-emerald-400">{calculateTotalValueEst()}</span>
                    <span className="text-[10px] text-gray-400 mr-1 font-bold">میلیون تومان</span>
                  </div>
                </div>
              </div>

              {/* Botton Action Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/5 pt-6 gap-4">
                <span className="text-xs text-gray-400 font-semibold">بابت هر پکیج گارانتی بازگشت وجه در صورت نارضایتی از جلسه اول داریم.</span>
                <button
                  onClick={() => {
                    onTrack('programDetails');
                    onStartAssessment();
                  }}
                  className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-6 py-3 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
                >
                  دریافت مشاوره و خرید این برنامه 
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
