import { useState } from 'react';
import { ClipboardCheck, Route, FileCheck, MessageSquareCode, ShieldAlert, ArrowLeft, ArrowDown, ChevronLeft } from 'lucide-react';
import { Step } from '../types';

interface HowItWorksProps {
  onStartAssessment: () => void;
  onTrack: (type: 'worksCta') => void;
}

export default function HowItWorks({ onStartAssessment, onTrack }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps: Step[] = [
    {
      id: 1,
      title: 'سنجش و ارزیابی (Assessment)',
      description: 'پر کردن کامل فرم آنلاین ارزیابی و مصاحبه ارزیابی توسط منتور ارشد جهت تعیین سطح و شناسایی نقاط ضعف و قوت.',
      deliverable: 'کارنامه تعیین سطح اولیه در چند مهارت اصلی',
      champaneBadge: 'گام نخست'
    },
    {
      id: 2,
      title: 'تشخیص مسیر دقیق (Path Diagnosis)',
      description: 'انتخاب نهایی بهترین مسیر از دو ماژول آکادمیک و جنرال بر اساس هدف مهاجرت و شرایط واقعی شما.',
      deliverable: 'ارائه تصویر شفاف مسیر شما و انتخاب نوع آزمون',
      champaneBadge: 'مسیریابی'
    },
    {
      id: 3,
      title: 'برنامه شخصی‌سازی شده (Personalized Plan)',
      description: 'تدوین جدول زمان‌بندی هفتگی, برنامه مطالعاتی و آموزشی متناسب با نقاط ضعف و قوت و ددلاین شما و مشخص کردن منابع. ',
      deliverable: 'نقشه راه آیلتس ویژه شخص شما',
      champaneBadge: 'شخصی‌سازی'
    },
    {
      id: 4,
      title: 'شروع فرایند آموزش (Guided Practice + Feedback)',
      description: 'آموزش تکنیک های موردنیاز هر 4 مهارت, ارسال تمرین‌ها و دریافت فیدبک تحلیلی به صورت موشکافانه.',
      deliverable: 'آمادگی کامل برای شرکت در آزمون در زمان موردنظر',
      champaneBadge: 'آموزش تخصصی'
    },
    {
      id: 5,
      title: 'بررسی آمادگی شما با آزمون آزمایشی (Exam Readiness + Mock)',
      description: 'اجرای تست‌های آزمایشی استاندارد کامپیوتری یا کاغذی با شرایط شبیه‌سازی شده و بهینه‌سازی ثانیه‌ای تکنیک‌های زمان‌بندی.',
      deliverable: 'مجوز سبز اگزمینر جهت ثبت‌نام در آزمون اصلی آیلتس',
      champaneBadge: 'گام نهایی'
    }
  ];

  return (
    <section className="py-20 bg-navy-deep font-sans relative text-right">
      <div className="absolute top-0 right-0 w-96 h-96 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        
        {/* Title */}
        <div className="text-center space-y-3 mb-16">
          <div className="text-xs text-champagne-gold font-bold uppercase tracking-wider">یک روش علمی مستمر، بدون سردرگمی</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">از ارزیابی دیجیتال تا حوزه آزمون آیلتس</h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
            بجای سرگردانی در کلاس‌های تکراری، سیستم مهندسی شده ما فرآیند آمادگی آیلتس شما را به ۵ مرحله شفاف تبدیل می‌کند.
          </p>
        </div>

        {/* Step Timeline Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline Buttons Column */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setActiveStep(st.id);
                  onTrack('worksCta');
                }}
                className={`w-full text-right p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 cursor-pointer outline-none ${
                  activeStep === st.id 
                    ? 'bg-navy-card/85 border-champagne-gold text-white gold-glow' 
                    : 'bg-navy-card/30 border-white/5 text-gray-400 hover:border-white/10 hover:text-gray-200'
                }`}
              >
                {/* Step indicator circle */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-colors ${
                  activeStep === st.id 
                    ? 'bg-champagne-gold text-navy-dark' 
                    : 'bg-navy-light text-champagne-light'
                }`}>
                  {st.id}
                </div>
                
                <div className="text-sm font-bold truncate">
                  {st.title.split('(')[0]}
                </div>

                <span className="text-[9px] mr-auto bg-navy-dark px-2 py-1 rounded border border-white/5 text-gray-400">
                  {st.champaneBadge}
                </span>
              </button>
            ))}
          </div>

          {/* Stepped Details display screen card */}
          <div className="lg:col-span-7 bg-navy-card rounded-2xl border-2 border-champagne-gold/20 p-6 md:p-8 space-y-6 relative overflow-hidden gold-glow">
            {/* Background absolute decor vector logo */}
            <div className="absolute top-0 right-0 p-8 text-champagne-gold/5 pointer-events-none select-none">
              <span className="text-9xl font-black font-mono leading-none">0{activeStep}</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-navy-light border border-champagne-gold/30 text-champagne-gold">
                {activeStep === 1 && <ClipboardCheck className="w-5 h-5" />}
                {activeStep === 2 && <Route className="w-5 h-5" />}
                {activeStep === 3 && <MessageSquareCode className="w-5 h-5" />}
                {activeStep === 4 && <FileCheck className="w-5 h-5" />}
                {activeStep === 5 && <ShieldAlert className="w-5 h-5" />}
              </div>
              <div>
                <span className="text-[10px] text-champagne-gold font-bold">بخش عملیاتی مرحله {activeStep}</span>
                <h3 className="text-lg font-bold text-white">{steps[activeStep-1].title}</h3>
              </div>
            </div>

            <p className="text-gray-300 text-xs md:text-sm leading-relaxed text-justify">
              {steps[activeStep-1].description}
            </p>

            {/* Deliverable result container */}
            <div className="bg-navy-dark/70 border-r-2 border-champagne-gold p-4 rounded-xl space-y-1">
              <span className="text-[11px] font-bold text-champagne-gold block uppercase tracking-wide">خروجی و دستاورد واقعی این گام:</span>
              <p className="text-white text-xs font-semibold leading-relaxed">
                {steps[activeStep-1].deliverable}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <span className="text-[10px] text-gray-500 font-mono">IELTS High Performance Framework</span>
              
              <button
                onClick={() => {
                  onTrack('worksCta');
                  onStartAssessment();
                }}
                className="text-xs text-champagne-gold hover:text-champagne-light font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                روش کار را ببین
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
