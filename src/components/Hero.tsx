import { motion } from 'motion/react';
import { ShieldCheck, Award, Zap, Compass, ChevronLeft } from 'lucide-react';

interface HeroProps {
  onStartAssessment: () => void;
  onScrollToPaths: () => void;
  onTrack: (type: 'heroCta') => void;
}

export default function Hero({ onStartAssessment, onScrollToPaths, onTrack }: HeroProps) {
  const handlePrimaryClick = () => {
    onTrack('heroCta');
    onStartAssessment();
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-16 md:pt-20 md:pb-28 flex items-center justify-center font-sans">
      {/* Premium Dynamic Animated Blurred Lights Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Soft Golden Light */}
        <motion.div
          animate={{
            x: [0, 320, -280, 200, 0],
            y: [0, -185, 225, -145, 0],
            scale: [1, 1.35, 0.8, 1.25, 1],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[480px] h-[480px] bg-champagne-gold/15 rounded-full blur-[130px]"
        />

        {/* Soft Bright Green (Emerald) Light */}
        <motion.div
          animate={{
            x: [0, -380, 300, -220, 0],
            y: [0, 240, -260, 160, 0],
            scale: [1, 1.35, 0.8, 1.25, 1],
          }}
          transition={{
            duration: 26,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-1/4 w-[520px] h-[520px] bg-emerald-500/15 rounded-full blur-[140px]"
        />

        {/* Soft White/Silver Light */}
        <motion.div
          animate={{
            x: [0, 300, -260, 340, 0],
            y: [0, 220, -280, -160, 0],
            scale: [1, 1.2, 0.9, 1.3, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 left-1/3 w-[420px] h-[420px] bg-white/8 rounded-full blur-[120px]"
        />
        
        {/* Deep Central Glow */}
        <motion.div
          animate={{
            x: [0, -180, 190, -130, 0],
            y: [0, -150, 160, 180, 0],
            scale: [1, 1.15, 0.85, 1.2, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] bg-champagne-gold/10 rounded-full blur-[150px]"
        />

        {/* Smooth transition gradient at the bottom of the section */}
        <div className="absolute inset-x-0 bottom-0 h-150 bg-gradient-to-t from-navy-dark to-transparent pointer-events-none z-10" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl space-y-8">
        
        {/* Upper Accent Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-deep border border-champagne-gold/30 gold-glow">
          <Award className="w-4 h-4 text-champagne-gold animate-bounce" />
          <span className="text-[11px] font-bold text-champagne-light tracking-wide">
           کمک به استعدادها و متخصصان برای عبور از مرزهای جغرافیایی 
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight md:leading-normal tracking-tight px-2">
         آموزش تخصصی <span className="text-gradient bg-gradient-to-l from-champagne-gold via-champagne-light to-champagne-gold bg-clip-text text-transparent">آیلتس</span> برای رسیدن به نمره موردنیاز
        </h1>

        {/* Subheadline */}
        <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed px-4">
          ویژه متقاضیانی که هدف مشخص، ددلاین کوتاه و نمره معین دارند. ما تکرارهای خسته‌کننده سنتی را با طراحی مسیر اختصاصی بر پایه متدولوژی کمبریج برطرف کرده‌ایم تا آیلتس مانع رسیدن شما به جایگاه بین‌المللی که شایسته آن هستید نشود.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 px-6 md:px-0">
          <button
            onClick={handlePrimaryClick}
            className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-4 rounded-xl font-bold text-sm hover:bg-champagne-light hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl gold-glow cursor-pointer flex items-center justify-center gap-2"
          >
            <Compass className="w-4.5 h-4.5 text-navy-dark" />
            ارزیابی رایگان مسیر من
          </button>
          
          <button
            onClick={() => {
              onTrack('heroCta');
              onScrollToPaths();
            }}
            className="w-full sm:w-auto bg-navy-card/80 text-champagne-light hover:text-white hover:bg-navy-light border border-champagne-gold/30 px-8 py-4 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer flex items-center justify-center gap-1.5 hover:border-champagne-gold"
          >
            مسیر مناسب من را ببین
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Micro Trust Indicators */}
        <div className="pt-8 border-t border-white/5 max-w-lg mx-auto">
          <p className="text-xs text-gray-400 mb-3 font-semibold">پشتیبانی جامع و بهینه‌سازی دقیق در تمامی مسیرهای هدف:</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Academic آکادمیک', color: 'from-amber-400/10 to-transparent', desc: 'تحصیل خارج کشور' },
              { label: 'General جنرال', color: 'from-blue-400/10 to-transparent', desc: 'کار و اقامت دائم' },
              { label: 'Retake بررسی ریتیک', color: 'from-indigo-400/10 to-transparent', desc: 'تلاش مجدد و رفع گره' }
            ].map((micro, idx) => (
              <div 
                key={idx} 
                className="bg-navy-deep/80 border border-white/5 py-3.5 px-2 rounded-xl flex flex-col items-center select-none hover:border-champagne-gold/20 transition-all duration-300"
              >
                <span className="text-[11px] font-bold text-white text-center">{micro.label}</span>
                <span className="text-[9px] text-gray-500 mt-1 whitespace-nowrap">{micro.desc}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
