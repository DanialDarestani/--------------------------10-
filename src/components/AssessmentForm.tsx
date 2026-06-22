import { useState, FormEvent } from 'react';
import { Target, Calendar, Award, Compass, Sparkles, BookOpen, Clock, ChevronLeft, ChevronRight, CheckCircle, RefreshCw } from 'lucide-react';
import { submitAssessment } from '../firebase';

interface AssessmentFormProps {
  onClose?: () => void;
  onTrack: (type: 'heroCta' | 'finalCta' | 'consultBook') => void;
  onComplete: (score: number) => void;
  initialType?: 'academic' | 'general' | 'retake' | null;
}

export default function AssessmentForm({ onClose, onTrack, onComplete, initialType }: AssessmentFormProps) {
  const [step, setStep] = useState(1);
  const [currentLevel, setCurrentLevel] = useState('Intermediate (Band 5.0 - 5.5)');
  const [targetScore, setTargetScore] = useState(7.0);
  const [examType, setExamType] = useState<'academic' | 'general' | 'retake'>(initialType || 'academic');
  const [deadline, setDeadline] = useState('۳ ماه');
  const [hoursPerDay, setHoursPerDay] = useState('۲ تا ۳ ساعت');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Suggested programs and plan dynamic feedback
  const getDynamicCustomAdvice = () => {
    let advice = "";
    let recommendedProgram = "";
    let estimatedDifficulty = "";

    if (examType === 'retake') {
      advice = "با توجه به سابقه آزمون، تمرکز ما روی بازخورد نویسی (Feedback Loop) برای تداوم Writing و تقویت دایره لغات فعال در Speaking خواهد بود تا از سقف نمره قبلی عبور کنید.";
      recommendedProgram = "برنامه تخصصی Retake Strategy + کارگاه رایتینگ";
      estimatedDifficulty = "شناسایی نقاط کور و تکرار سریع";
    } else if (targetScore >= 7.5) {
      advice = "رسیدن به نمره نخبگی (روی رنج ۷.۵ و بالاتر) نیازمند بهینه‌سازی ثانیه‌ای مهارت ریدینگ و بازنویسی حرفه‌ای ایده‌ها در تسک ۲ رایتینگ است. رویکرد ما واژگان سطح C1 خواهد بود.";
      recommendedProgram = "برنامه VIP با منتورینگ دونفره + پکیج اختصاصی Speaking";
      estimatedDifficulty = "پیشرفته و نیازمند انضباط بالا";
    } else {
      advice = "هدف شما کاملاً واقع‌بینانه و بهینه است. با تمرکز بر پیاده‌سازی تمپلیت‌های نمره ۷ و ساختاردهی لیسنینگ، در بازه انتخابی شانس موفقیت بالایی دارید.";
      recommendedProgram = "پکیج آیلتس جامع Full Program";
      estimatedDifficulty = "متوسط و گام‌به‌گام";
    }

    return { advice, recommendedProgram, estimatedDifficulty };
  };

  const handleNext = () => {
    onTrack('heroCta');
    setStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!phone || !fullName) {
      alert("لطفاً نام و شماره تماس خود را وارد نمایید.");
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const { advice, recommendedProgram } = getDynamicCustomAdvice();
      await submitAssessment({
        fullName,
        phone,
        currentLevel,
        examType,
        targetScore,
        deadline,
        hoursPerDay,
        recommendedProgram,
        advice
      });
      onTrack('consultBook');
      onComplete(targetScore);
      setSubmitted(true);
    } catch (err) {
      console.error("Firestore database persist error:", err);
      setSubmitError("خطایی در ذخیره اطلاعات رخ داد. لطفاً مجدداً امتحان کنید.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setCurrentLevel('Intermediate (Band 5.0 - 5.5)');
    setTargetScore(7.0);
    setExamType('academic');
    setDeadline('۳ ماه');
    setHoursPerDay('۲ تا ۳ ساعت');
    setPhone('');
    setFullName('');
    setSubmitted(false);
    setSubmitError(null);
  };

  const { advice, recommendedProgram, estimatedDifficulty } = getDynamicCustomAdvice();

  return (
    <div className="bg-navy-deep border-2 border-champagne-gold rounded-3xl p-4 pt-12 pb-6 sm:p-6 md:p-8 max-w-2xl mx-auto shadow-2xl relative text-right" dir="rtl">
      {onClose && (
        <button 
          onClick={onClose} 
          className="absolute top-3 left-3 sm:top-4 sm:left-4 text-gray-400 hover:text-champagne-gold text-2xl font-bold cursor-pointer p-2 transition-colors z-20"
        >
          ✕
        </button>
      )}

      {/* Progress Header */}
      {!submitted && (
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-navy-light border border-champagne-gold/30">
              <Compass className="text-champagne-gold w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">ابزار سنجش هوشمند مسیر آیلتس</h3>
              <p className="text-xs text-gray-400 mt-1">تیم آکادمی بر اساس جواب شما مناسب‌ترین روش‌شناسی را استخراج می‌کند</p>
            </div>
          </div>
          
          {/* Progress Dots */}
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3, 4].map((s) => (
              <div 
                key={s} 
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  s === step 
                    ? 'w-1/3 bg-champagne-gold' 
                    : s < step 
                    ? 'w-8 bg-champagne-dark' 
                    : 'w-8 bg-navy-light'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {!submitted ? (
        <div>
          {/* Step 1: Current Level */}
          {step === 1 && (
            <div className="animate-fade-in space-y-4">
              <h4 className="text-lg font-bold text-champagne-light flex items-center gap-2">
                <span className="text-champagne-gold font-mono">01.</span> سطح زبانی فعلی خود را چگونه ارزیابی می‌کنی؟
              </h4>
              <p className="text-xs text-gray-400">یک تخمین کلی بدهید تا شدت و شیب آموزش تعیین شود.</p>
              
              <div className="grid grid-cols-1 gap-2.5 mt-4">
                {[
                  { val: 'Elementary (زیر نمره ۴.۰)', desc: 'آشنایی محدود، فقط کلمات پایه را بلدم' },
                  { val: 'Pre-Intermediate (Band 4.0 - 4.5)', desc: 'می‌توانم صحبت‌های کوتاه بکنم ولی اشتباهات گرامری زیادی دارم' },
                  { val: 'Intermediate (Band 5.0 - 5.5)', desc: 'توانایی انتقال منظور را دارم اما نمره عالی راندمان متکی به تمپلیت است' },
                  { val: 'Upper-Intermediate (Band 6.0 - 6.5)', desc: 'روان صحبت می‌کنم ولی در ساختار رایتینگ اکادمیک و تسک دشوار ضعف دارم' },
                  { val: 'Advanced (Band 7.0+)', desc: 'تسلط بالا، نیاز به ظرافت‌های رایتینگ و تلفظ برای ارتقا به نمره‌های خاص' }
                ].map((item) => (
                  <label 
                    key={item.val} 
                    className={`block p-3 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                      currentLevel === item.val 
                        ? 'bg-navy-card border-champagne-gold text-white gold-glow' 
                        : 'border-white/5 bg-navy-card/40 text-gray-300 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="currentLevel"
                          value={item.val}
                          checked={currentLevel === item.val}
                          onChange={() => setCurrentLevel(item.val)}
                          className="accent-champagne-gold w-3.5 h-3.5"
                        />
                        <span className="font-bold text-xs sm:text-sm">{item.val}</span>
                      </div>
                    </div>
                    <span className="block mr-6 text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">{item.desc}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Target Score & Exam Type */}
          {step === 2 && (
            <div className="animate-fade-in space-y-6">
              <div>
                <h4 className="text-lg font-bold text-champagne-light flex items-center gap-2 mb-2">
                  <span className="text-champagne-gold font-mono">02.</span> نوع آزمون هدف و نمره آیلتس مورد نیازت چقدر است؟
                </h4>
                <p className="text-xs text-gray-400">محدوده نمره مطلوب به صورت مستقیم روی مسیر مطالعه اثر دارد.</p>
              </div>

              {/* Exam type selector */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 shrink-0">
                {(['academic', 'general', 'retake'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setExamType(type)}
                    className={`p-2 sm:p-3 rounded-lg border-2 text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                      examType === type 
                        ? 'bg-navy-card border-champagne-gold text-champagne-gold font-bold' 
                        : 'border-white/5 bg-navy-card/30 text-gray-400 hover:border-white/10'
                    }`}
                  >
                    {type === 'academic' && (
                      <span className="block truncate">تحصیل (Academic)</span>
                    )}
                    {type === 'general' && (
                      <span className="block truncate">مهاجرت (General)</span>
                    )}
                    {type === 'retake' && (
                      <span className="block truncate">مجدد (Retake)</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Target band slider */}
              <div className="bg-navy-card/60 p-5 rounded-2xl border border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">نمره مورد نیاز (IELTS Band):</span>
                  <span className="text-2xl font-bold font-mono text-champagne-gold block border border-champagne-gold/30 px-3 py-1 rounded bg-navy-dark">
                    {targetScore.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min="5.5"
                  max="8.5"
                  step="0.5"
                  value={targetScore}
                  onChange={(e) => setTargetScore(parseFloat(e.target.value))}
                  className="w-full h-2 bg-navy-light rounded-lg appearance-none cursor-pointer accent-champagne-gold"
                />
                <div className="flex justify-between text-[11px] text-gray-500 font-mono">
                  <span>5.5 (پایین‌ترین)</span>
                  <span>7.0 (مطلوب)</span>
                  <span>8.5 (نخبگان)</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Date & Deadlines */}
          {step === 3 && (
            <div className="animate-fade-in space-y-4">
              <h4 className="text-lg font-bold text-champagne-light flex items-center gap-2">
                <span className="text-champagne-gold font-mono">03.</span> محدودیت زمان و میزان تلاش روزانه
              </h4>
              <p className="text-xs text-gray-400">تا کی باید مدرک آیلتس در دستت باشد و چند ساعت روزانه می‌توانی وقت بگذاری؟</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                {/* Deadlines */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-300 block mb-1">زمان باقیمانده تا ددلاین شما:</label>
                  {['۱ ماه (اضطراری)', '۳ ماه (فشرده)', '۶ ماه (هدفمند)', 'بیش از ۶ ماه'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setDeadline(item)}
                      className={`w-full text-right p-2.5 sm:p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                        deadline === item 
                          ? 'bg-navy-card border-champagne-gold text-champagne-gold font-bold' 
                          : 'border-white/5 bg-navy-card/20 text-gray-400 hover:border-white/10'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                {/* Hours available */}
                <div className="space-y-1.5">
                  <label className="text-xs text-gray-300 block mb-1">زمان مطالعه روزانه مستمر:</label>
                  {['۱ ساعت یا کمتر', '۲ تا ۳ ساعت', '۴ تا ۵ ساعت', 'تمام وقت (شغلم آیلتسه!)'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setHoursPerDay(item)}
                      className={`w-full text-right p-2.5 sm:p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                        hoursPerDay === item 
                          ? 'bg-navy-card border-champagne-gold text-champagne-gold font-bold' 
                          : 'border-white/5 bg-navy-card/20 text-gray-400 hover:border-white/10'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Contact & Unlock Assessment Formula */}
          {step === 4 && (
            <form onSubmit={handleSubmit} className="animate-fade-in space-y-6">
              <div>
                <h4 className="text-lg font-bold text-champagne-light flex items-center gap-2">
                  <span className="text-champagne-gold font-mono">04.</span> قفل نتایج ارزیابی را باز کنید
                </h4>
                <p className="text-xs text-gray-400 mt-1">مشخصات ارتباطی خود را وارد کنید تا کارنامه عارضه‌یابی دیجیتال هوشمند شما نمایش داده شود.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-300 mb-1.5 font-bold">نام و نام خانوادگی شما:</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: علی کشاورز"
                    className="w-full bg-navy-card border-2 border-white/5 focus:border-champagne-gold px-4 py-3 rounded-xl text-white text-sm outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-300 mb-1.5 font-bold">شماره تماس (ترجیحاً دارای واتساپ/تلگرام):</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="مثال: 09123456789"
                    className="w-full bg-navy-card border-2 border-white/5 focus:border-champagne-gold px-4 py-3 rounded-xl text-white text-sm outline-none transition-all text-left font-mono"
                  />
                  <span className="text-[10px] text-gray-500 block mt-1.5">حریم خصوصی شما تضمین شده است و اطلاعات کاملاً محرمانه ذخیره می‌شوند.</span>
                </div>
              </div>
            </form>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-8">
            {step > 1 ? (
              <button 
                onClick={handlePrev}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-all cursor-pointer font-bold"
              >
                <ChevronRight className="w-4 h-4" />
                مرحله قبلی
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="bg-champagne-gold text-navy-dark px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-champagne-light transition-all cursor-pointer flex items-center gap-1.5 shadow-lg active:scale-95"
              >
                تایید و ادامه
                <ChevronLeft className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex flex-col items-end gap-2">
                {submitError && (
                  <span className="text-red-400 text-xs font-bold font-sans mb-1">{submitError}</span>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                  className={`bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-3 rounded-xl font-bold text-xs hover:bg-champagne-light transition-all cursor-pointer flex items-center gap-2 gold-glow ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Sparkles className={`w-4 h-4 ${isSubmitting ? 'animate-spin' : ''}`} />
                  {isSubmitting ? 'در حال تحلیل و ثبت...' : 'تحلیل هوشمند و ثبت ارزیابی'}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Dynamic Finalized report */
        <div className="animate-fade-in text-center space-y-6">
          <div className="inline-flex justify-center items-center bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 w-16 h-16 rounded-full">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h4 className="text-2xl font-bold text-white">ارزیابی تخصصی شما با موفقیت آماده شد!</h4>
            <p className="text-xs text-emerald-400">مشاور ارشد آکادمی حداکثر تا ۲ ساعت دیگر جهت ارزیابی حضوری تماس می‌گیرد.</p>
          </div>

          {/* Beautiful result snippet dashboard */}
          <div className="bg-navy-card/70 border-2 border-champagne-gold/30 rounded-2xl p-6 text-right space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <span className="text-xs font-bold text-gray-400">کاربر: <span className="text-white text-sm font-normal mr-1">{fullName}</span></span>
              <span className="text-xs bg-navy-light px-2.5 py-1 rounded-full border border-champagne-gold/20 text-champagne-gold font-mono uppercase">
                IELTS {examType} Path
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
              <div className="bg-navy-dark/80 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block mb-0.5">بازه زمانی</span>
                <span className="text-white font-bold">{deadline}</span>
              </div>
              <div className="bg-navy-dark/80 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block mb-0.5">آمادگی فعلی</span>
                <span className="text-white font-bold">{currentLevel.split('(')[0]}</span>
              </div>
              <div className="bg-navy-dark/80 p-2.5 rounded-lg">
                <span className="text-[10px] text-gray-500 block mb-0.5 font-bold text-champagne-gold">بند هدف</span>
                <span className="text-champagne-light font-bold">Band {targetScore.toFixed(1)}</span>
              </div>
            </div>

            <div className="space-y-2 mt-4 pt-2 border-t border-white/5">
              <div className="text-xs text-champagne-light font-bold flex items-center gap-1.5">
                <Award className="w-4 h-4 text-champagne-gold" />
                برنامه پیشنهادی آکادمی: <span className="text-white bg-navy-light px-2 py-0.5 rounded text-[11px]">{recommendedProgram}</span>
              </div>
              <div className="text-xs text-gray-300 leading-relaxed bg-navy-dark/50 p-3 rounded-lg border border-white/5 text-justify">
                {advice}
              </div>
              <div className="text-[11px] text-gray-400 flex items-center justify-between">
                <span>شدت تلاش: <strong className="text-white">{hoursPerDay} در روز</strong></span>
                <span>درجه سختی فرآیند: <strong className="text-champagne-gold">{estimatedDifficulty}</strong></span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 justify-center pt-4">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 bg-navy-light border border-white/10 hover:border-champagne-gold text-xs px-4 py-2.5 rounded-xl text-gray-300 hover:text-white transition-all cursor-pointer font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              محاسبه مجدد
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="bg-champagne-gold text-navy-dark px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-champagne-light transition-all cursor-pointer"
              >
                بستن پنجره
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
