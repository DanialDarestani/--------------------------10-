import { CheckCircle2, PhoneCall, Phone, MessageCircle } from 'lucide-react';

interface DirectCallCTAProps {
  onStartAssessment: () => void;
  onTrack: (type: string) => void;
}

export default function DirectCallCTA({ onStartAssessment, onTrack }: DirectCallCTAProps) {
  const scrollToBookingPanel = () => {
    onTrack('finalCta');
    const element = document.getElementById('booking-widget-panel');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-navy-deep font-sans relative text-right border-t border-white/5">
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Headline blocks */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block font-sans">نقطه فرود نهایی شما در تصمیم‌گیری</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight font-sans tracking-tight">مسیر مناسب برای Band هدف خودت را پیدا کن</h2>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-lg font-sans">
              آماده‌اید مطالعه بی‌فایده سنتی را کنار بگذارید؟ شما دو مسیر پیش رو دارید: شروع ارزیابی آنلاین دیجیتال همین حالا، یا ارتباط مستقیم تلفنی و آنلاین با منتور ارشد آکادمی جهت دریافت مشاوره راهبردی آزمون.
            </p>

            {/* Left Side Program Checklist */}
            <div className="space-y-3 pt-2 font-sans">
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>تعیین هدف دقیق برساس نیاز ها و اهداف شما</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>شرح کامل روند کار و رفع تمامی ابهامات و سوالات شما</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>طراحی مسیر شخصی‌سازی شده متناسب با وضعیت و نمره موردنظر شما</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 font-sans">
              <button
                id="cta-start-assessment-btn"
                onClick={() => {
                  onTrack('finalCta');
                  onStartAssessment();
                }}
                className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-3.5 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-xl gold-glow cursor-pointer text-center"
              >
                شروع ارزیابی آنلاین همین حالا
              </button>
              <button
                id="cta-scroll-booking-btn"
                onClick={scrollToBookingPanel}
                className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-6 py-3.5 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
              >
                دریافت مشاوره و تماس مستقیم
              </button>
            </div>
          </div>

          {/* Right Direct Call Invitation Card */}
          <div id="booking-widget-panel" className="lg:col-span-6 w-full">
            <div className="bg-navy-card rounded-3xl border-2 border-champagne-gold p-6 md:p-8 space-y-6 shadow-2xl relative gold-glow transition-all duration-300 hover:scale-[1.01]">
              <div className="absolute top-4 left-4 p-2.5 bg-navy-light rounded-lg border border-champagne-gold/20 text-champagne-gold">
                <PhoneCall className="w-5 h-5 animate-pulse" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-champagne-gold font-bold uppercase tracking-wider bg-champagne-gold/10 px-2.5 py-1 rounded border border-champagne-gold/20 inline-block font-sans">مشاوره و ثبت‌نام سریع</span>
                <h3 className="text-xl font-bold text-white font-sans">دریافت مشاوره و تماس مستقیم با مشاور آکادمی</h3>
                <p className="text-xs text-gray-400 leading-relaxed text-justify font-sans">
                  جهت دریافت مشاوره فوری، تنظیم جلسه تعیین سطح و ارزیابی, و یا اطلاع دقیق از شرایط ثبت‌نام دوره‌ها به صورت VIP اختصاصی و انفرادی، می‌توانید از طریق شماره زیر مستقیماً با آکادمی ارتباط برقرار کنید.
                </p>
              </div>

              <div className="bg-navy-dark/60 p-5 rounded-2xl border border-white/5 space-y-4">
                <div className="flex flex-col items-center justify-center py-4 space-y-2 border-b border-white/5">
                  <span className="text-[11px] text-gray-400 font-sans">شماره مستقیم تماس و شبکه‌های اجتماعی:</span>
                  <a 
                    id="cta-tel-link-1"
                    href="tel:09120380456" 
                    className="text-2xl md:text-3xl font-black font-mono text-champagne-gold hover:text-champagne-light transition-all tracking-wider block hover:scale-105 duration-300"
                    dir="ltr"
                  >
                    02191090348
                  </a>
                </div>

                <div className="grid grid-cols-1 min-[370px]:grid-cols-2 gap-2.5 text-xs font-sans">
                  <a 
                    id="cta-tel-btn"
                    href="tel:02191090348"
                    className="flex items-center justify-center gap-1.5 bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark font-black py-3 px-2 rounded-xl transition-all duration-300 hover:opacity-90 active:scale-95 text-center cursor-pointer text-[11px] sm:text-xs truncate whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>تماس تلفنی</span>
                  </a>
                  <a 
                    id="cta-telegram-btn"
                    href="https://t.me/erfandehghan_ielts_support" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-navy-light text-slate-200 border border-white/5 hover:border-champagne-gold/50 font-bold py-3 px-2 rounded-xl transition-all duration-300 hover:text-white cursor-pointer text-[11px] sm:text-xs truncate whitespace-nowrap"
                  >
                    <svg className="w-3.5 h-3.5 shrink-0 fill-sky-400" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.24-.213-.054-.333-.373-.12l-6.87 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.458c.536-.196.104.102-.136.221z"/>
                    </svg>
                    <span>ارتباط در تلگرام</span>
                  </a>
                  <a 
                    id="cta-whatsapp-btn"
                    href="https://wa.me/989120380456" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-navy-light text-slate-200 border border-white/5 hover:border-champagne-gold/50 font-bold py-3 px-2 rounded-xl transition-all duration-300 hover:text-white cursor-pointer text-[11px] sm:text-xs truncate whitespace-nowrap"
                  >
                    <svg className="w-3.5 h-3.5 shrink-0 fill-emerald-400" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413"/>
                    </svg>
                    <span>ارتباط در واتساپ</span>
                  </a>
                  <a 
                    id="cta-bale-btn"
                    href="https://ble.ir/erfandehghan_ielts_support" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 bg-navy-light text-slate-200 border border-white/5 hover:border-champagne-gold/50 font-bold py-3 px-2 rounded-xl transition-all duration-300 hover:text-white cursor-pointer text-[11px] sm:text-xs truncate whitespace-nowrap"
                  >
                    <img 
                      src="/logo-Bale-app-download-png-vector-Toranjlogo (1).png" 
                      alt="بله" 
                      className="w-3.5 h-3.5 object-contain brightness-110 shrink-0" 
                      referrerPolicy="no-referrer"
                    />
                    <span>ارتباط در بله</span>
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-center text-gray-400 bg-navy-light/40 py-2.5 rounded-xl border border-white/5 font-sans">
                ⏳ زمان پاسخگویی مستقیم: <strong className="text-white">همه‌روزه از ساعت ۱۰:۰۰ الی ۱۹:۰۰</strong>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
