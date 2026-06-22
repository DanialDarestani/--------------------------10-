import { useState } from 'react';
import { HelpCircle, AlertTriangle, ArrowUpRight, Compass, Sparkles, Sliders, Timer, RefreshCw } from 'lucide-react';
import { Problem } from '../types';

interface ProblemRecognitionProps {
  onStartAssessment: () => void;
  onTrack: (type: 'problemSolved') => void;
}

export default function ProblemRecognition({ onStartAssessment, onTrack }: ProblemRecognitionProps) {
  const [activeProblem, setActiveProblem] = useState<string | null>('problem-1');

  const problems: Problem[] = [
    {
      id: 'problem-1',
      pain: 'نمی‌دانی با منابع انبوه فعلی دقیقاً از کجا شروع کنی',
      empathy: 'بیش از ۲۰۰ کتاب، کانال تلگرام، و ویدیو یوتیوب شما را محاصره کرده است و احساس گیجی مطلق می‌کنی.',
      solution: 'ما در شروع کار کتب کلی را کنار می‌گذاریم. با یک تست دیجیتال سطح استرس، عملکرد دستوری و نقاط طلایی گرامر را عارضه‌یابی کرده و فقط روی صفحات خاص تمرکز می‌کنیم.',
      benefit: 'صرفه‌جویی در حداقل ۴۰ ساعت مطالعه مطالب نامربوط در هفته اول.'
    },
    {
      id: 'problem-2',
      pain: 'نمره مهارت رایتینگ (Writing) شما بالاتر نمی‌رود',
      empathy: 'بارها خودتان نوشته‌اید ولی روی بازه ۵.۵ یا ۶.۰ منجمد شده‌اید و دلیل پیشرفت نکردن را متوجه نمی‌شوید.',
      solution: 'تصحیح بر مبنای ۴ ستون واژگان، گرامر، ربط منطقی، و پاسخ به سوال (Task Response). ما ساختار پاراگراف‌نویسی استدلالی را بازخورد به بازخورد ویرایش مجدد می‌کنیم.',
      benefit: 'مشاهده افزایش حداقل ۰.۵ نمره رایتینگ با کارگاه‌های بازخورد دیجیتال.'
    },
    {
      id: 'problem-3',
      pain: 'زمان و ددلاین ارسال نمره بسیار نزدیک و بحرانی است',
      empathy: 'فقط چند هفته فرصت دارید و استرس آزمون یا اپلای تمرکز را برای برنامه‌ریزی از شما سلب کرده است.',
      solution: 'پیاده‌سازی برنامه میکرو فشرده با مهندسی معکوس. حذفیات کل کتب و تمرکز انحصاری بر الگوهای پرایم (Prime Templates) ریدینگ و تکنیک پیش‌بینی لیسنینگ.',
      benefit: 'بهینه‌سازی صددرصدی زمان باقیمانده بدون تحمیل محتوای بیهوده.'
    },
    {
      id: 'problem-4',
      pain: 'قبلاً امتحان دادی ولی به نمره‌ای که تعهد دادی نرسیدی',
      empathy: 'شرکت در آزمون تکراری بدون تعویض استراتژی فقط فرسودگی، هدررفت مجدد هزینه ثبت‌نام و افت باور به نفس را به دنبال دارد.',
      solution: 'رویکرد درمان ریشه‌ای (Retake Strategy). ما بجای تدریس مجدد گرامر پایه، پاسخ‌های واقعی شما در اتاق آزمون قبلی‌تان را شبیه‌سازی و آنالیز خطا (Contrastive Analysis) می‌کنیم.',
      benefit: 'تمرکز صددرصدی روی نقاط کوری که باعث کسر نمره از نمره نهایی شما بودند.'
    }
  ];

  const handleProblemClick = (id: string) => {
    setActiveProblem(activeProblem === id ? null : id);
    onTrack('problemSolved');
  };

  return (
    <section className="py-20 bg-navy-dark font-sans relative text-right">
      <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-5xl">
        
        {/* Header Block */}
        <div className="text-center space-y-3 mb-16">
          <div className="text-xs text-champagne-gold font-bold uppercase tracking-wider">چالش‌های رایج متقاضیان آیلتس</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">کدام مشکل در مسیر آیلتس ذهن شما را درگیر کرده است؟</h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
            بجای شروع بی‌برنامه و تکرار دوره‌های عمومی، بیایید مستقیماً درد اصلی و گره مهارتی شما را بررسی کنیم.
          </p>
        </div>

        {/* Dynamic Empathy Grid and Interactive accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* List of Problems */}
          <div className="lg:col-span-7 space-y-4">
            {problems.map((prob) => {
              const isOpen = activeProblem === prob.id;
              return (
                <div
                  key={prob.id}
                  onClick={() => handleProblemClick(prob.id)}
                  className={`border rounded-2xl p-5 transition-all duration-300 cursor-pointer ${
                    isOpen 
                      ? 'bg-navy-card/80 border-champagne-gold' 
                      : 'bg-navy-card/40 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg transition-colors ${isOpen ? 'bg-champagne-gold text-navy-dark' : 'bg-navy-light text-champagne-gold'}`}>
                        {prob.id === 'problem-1' && <Sliders className="w-4 h-4" />}
                        {prob.id === 'problem-2' && <Sparkles className="w-4 h-4" />}
                        {prob.id === 'problem-3' && <Timer className="w-4 h-4 text-rose-400" />}
                        {prob.id === 'problem-4' && <RefreshCw className="w-4 h-4 text-amber-400" />}
                      </div>
                      <span className="font-bold text-sm md:text-base text-white">{prob.pain}</span>
                    </div>
                    <span className="text-xs text-champagne-gold font-bold">
                      {isOpen ? 'بستن' : 'مشاهده تحلیل'}
                    </span>
                  </div>

                  {/* Fully Animated Disclosure block */}
                  {isOpen && (
                    <div className="mt-4 pt-4 border-t border-white/5 space-y-3 text-xs leading-relaxed text-gray-300 animate-fade-in">
                      <p className="p-3 bg-navy-dark/40 rounded-lg text-rose-300 border-r-2 border-rose-400">
                        <strong className="block mb-1 text-[11px] font-bold text-neutral-400">ریشه احساس شما:</strong> 
                        {prob.empathy}
                      </p>
                      
                      <div className="bg-navy-light/40 p-4 rounded-lg text-gray-300 border-r-2 border-champagne-gold">
                        <strong className="block mb-1 text-champagne-light font-bold">راهکار متمایز آکادمی ما:</strong>
                        {prob.solution}
                        <div className="mt-2 text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          دستاورد نهایی: {prob.benefit}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Call-out Visual Board */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-navy-card to-navy-light border border-champagne-gold/30 rounded-2xl p-6 md:p-8 space-y-6 text-center text-slate-200 relative overflow-hidden gold-glow">
            <div className="absolute -top-10 -left-10 w-44 h-44 bg-champagne-gold/5 rounded-full blur-xl pointer-events-none" />
            
            <h3 className="text-xl font-bold text-white leading-normal">زمان را برای روش‌های تکراری سنتی هدر ندهید!</h3>
            
            <p className="text-gray-400 text-xs leading-relaxed">
              هر ماه تأخیر در گرفتن آیلتس و عدم سابمیت پرونده، شانس شما را برای دریافت جاب‌آفر یا اسکالرشیپ تحصیلی کاهش می‌دهد. بیایید همین امروز نسخه تخصصی شما را پیاده کنیم.
            </p>

            <button
              onClick={() => {
                onTrack('problemSolved');
                onStartAssessment();
              }}
              className="w-full bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark font-bold text-xs py-3.5 rounded-xl hover:bg-champagne-light hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer gold-glow"
            >
              مسیر مناسب من را پیدا کن
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="text-[10px] text-gray-500 font-mono">
              تعداد متقاضیان فعال این هفته: ۶۷ پرونده موفق
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
