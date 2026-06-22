import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  ChevronLeft, 
  ShieldCheck, 
  Eye, 
  X, 
  Quote 
} from 'lucide-react';
import { SUCCESS_STORIES as stories, FADED_SUCCESS_STORIES as fadedStories } from '../data/successStories';

interface SocialProofProps {
  onStartAssessment: () => void;
  onTrack: (type: 'testiSlider') => void;
  onGoToSuccessStories?: () => void;
}

export default function SocialProof({ onStartAssessment, onTrack, onGoToSuccessStories }: SocialProofProps) {
  const [filter, setFilter] = useState<'all' | 'academic' | 'general' | 'retake'>('all');
  const [selectedStoryForCert, setSelectedStoryForCert] = useState<any | null>(null);

  const filteredStories = filter === 'all' 
    ? stories 
    : stories.filter((s) => s.tag === filter);

  // Filtered stories sliced to maximum of 3
  const visibleStories = filteredStories.slice(0, 3);

  return (
    <section className="py-20 bg-navy-dark font-sans relative text-right">
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center space-y-3 mb-12">
          <div className="text-xs text-champagne-gold font-bold uppercase tracking-wider">سند اعتبار و نتایج صریح دانش‌آموزان</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">کارنامه واقعی و داستان موفقیت‌ها</h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-xl mx-auto">
            نتایج زیر مایه افتخار آکادمی ماست؛ افرادی که دقیقاً مثل شما با ددلاین کوتاه و نمره هدف از سد آزمون آیلتس گذشتند.
          </p>
        </div>

        {/* Filter Navigation tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {(
            [
              { code: 'all', label: 'تمام کارنامه‌ها' },
              { code: 'academic', label: 'مسیرهای آکادمیک' },
              { code: 'general', label: 'مسیرهای جنرال' },
              { code: 'retake', label: 'ریتیک و تلاش مجدد' }
            ] as const
          ).map((t) => (
            <button
              key={t.code}
              onClick={() => {
                setFilter(t.code);
                onTrack('testiSlider');
              }}
              className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                filter === t.code 
                  ? 'bg-champagne-gold text-navy-dark border-champagne-gold font-bold font-sans' 
                  : 'bg-navy-card/60 text-gray-400 border-white/5 hover:border-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Dynamic active stories grid (Maximum 6) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {visibleStories.map((story) => (
            <div
              key={story.id} 
              className="bg-navy-card rounded-2xl border-2 border-white/5 hover:border-champagne-gold/30 p-6 md:p-8 space-y-6 flex flex-col justify-between transition-all group gold-glow-hover animate-fade-in"
            >
              <div className="space-y-4">
                
                {/* Header Row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl ${story.avatarColor} flex items-center justify-center font-extrabold text-sm`}>
                      {story.name[0]}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-white group-hover:text-champagne-light transition-colors">{story.name}</h3>
                      <span className="text-[10px] text-gray-400 font-mono font-bold block">{story.duration}</span>
                    </div>
                  </div>
                  
                  <span className="text-[9px] font-bold tracking-widest bg-navy-light text-champagne-gold px-2.5 py-1 rounded-full uppercase">
                    {story.tag}
                  </span>
                </div>

                {/* Official TRF Actual Certificate Image */}
                <div 
                  onClick={() => setSelectedStoryForCert(story)}
                  className="group/img relative rounded-xl border border-white/5 bg-navy-light/10 overflow-hidden cursor-pointer hover:border-champagne-gold/40 hover:shadow-2xl transition-all duration-300"
                >
                  <img 
                    src={story.certificateUrl || "/morteza-rezaeifar-certificate.jpg"} 
                    alt={`کارنامه رسمی ${story.name}`} 
                    className="w-full h-48 object-cover object-top filter contrast-[1.01] brightness-[0.92] group-hover/img:scale-[1.03] group-hover/img:brightness-100 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Transparent overlay indicating click to enlarge */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent flex flex-col justify-end p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-white/90 font-bold bg-navy-dark/80 px-2 py-1 rounded border border-white/5 flex items-center gap-1 backdrop-blur-sm">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        برگه معتبر کارنامه داوطلب (TRF)
                      </span>
                      <div className="w-7 h-7 rounded-full bg-champagne-gold/90 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/img:scale-110">
                        <Eye className="w-3.5 h-3.5 text-navy-dark animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Highly stylized 'Gained Score' text element right below TRF */}
                <div className="bg-navy-dark/40 px-4 py-3 rounded-xl border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-emerald-400 text-emerald-400 shrink-0" />
                    <span className="text-xs text-champagne-gold font-bold">نمره رسمی کسب شده:</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-black font-sans bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 font-sans">
                    {story.outcome}
                  </span>
                </div>

                {/* Detailed info steps */}
                <div className="space-y-3 pt-2 text-right text-xs">
                  <div>
                    <strong className="text-white text-[11px] block mb-1 font-sans font-bold">هدف زبان‌آموز:</strong>
                    <p className="text-gray-400 font-sans">{story.target}</p>
                  </div>

                  <div className="border-t border-white/5 pt-2">
                    <strong className="text-red-400/80 text-[11px] block mb-1 font-sans font-bold">مشکل اساسی در حین آموزش:</strong>
                    <p className="text-gray-400 leading-relaxed text-justify font-sans">{story.problem}</p>
                  </div>

                  <div className="border-t border-white/5 pt-2">
                    <strong className="text-champagne-gold text-[11px] block mb-1 font-sans font-bold">مسیر طی شده در آکادمی:</strong>
                    <p className="text-gray-300 leading-relaxed text-justify font-sans">{story.pathway}</p>
                  </div>
                </div>

              </div>

              {/* Verbal Testimonial Box */}
              <div className="pt-4 border-t border-white/5 relative mt-6">
                <Quote className="w-8 h-8 text-champagne-gold/5 absolute -top-1 -left-2" />
                <p className="text-xs text-gray-300 italic leading-relaxed text-justify relative z-10 font-sans">
                  &quot;{story.testimonial}&quot;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic button & Faded cards layout wrapper */}
        <div className="relative mt-16 w-full">
          {/* Faded/Out-of-reach display of 3 extra success stories underneath */}
          <div className="relative overflow-hidden max-h-[360px] select-none pointer-events-none">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-75">
              {fadedStories.map((story) => (
                <div
                  key={story.id} 
                  className="bg-navy-card rounded-2xl border-2 border-white/5 p-6 md:p-8 space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header Row */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl ${story.avatarColor} flex items-center justify-center font-extrabold text-sm`}>
                          {story.name[0]}
                        </div>
                        <div>
                          <h3 className="font-extrabold text-sm text-white">{story.name}</h3>
                          <span className="text-[10px] text-gray-400 font-mono font-bold block">{story.duration}</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold tracking-widest bg-navy-light text-champagne-gold px-2.5 py-1 rounded-full uppercase">
                        {story.tag}
                      </span>
                    </div>

                    {/* Image container inline */}
                    <div className="relative rounded-xl border border-white/5 bg-navy-light/10 overflow-hidden">
                      <img 
                        src={story.certificateUrl || "/morteza-rezaeifar-certificate.jpg"} 
                        alt={`کارنامه رسمی ${story.name}`} 
                        className="w-full h-48 object-cover object-top filter contrast-[1.01] brightness-[0.92]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent flex flex-col justify-end p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] text-white/90 font-bold bg-navy-dark/80 px-2 py-1 rounded border border-white/5 flex items-center gap-1 backdrop-blur-sm">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            برگه کارنامه داوطلب (TRF)
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Highly stylized 'Gained Score' text */}
                    <div className="bg-navy-dark/40 px-4 py-3 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 fill-emerald-400 text-emerald-400 shrink-0" />
                        <span className="text-xs text-champagne-gold font-bold">نمره رسمی کسب شده:</span>
                      </div>
                      <span className="text-xs text-emerald-400 font-black font-sans bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                        {story.outcome}
                      </span>
                    </div>

                    {/* Detailed info steps */}
                    <div className="space-y-3 pt-2 text-right text-xs">
                      <div>
                        <strong className="text-white text-[11px] block mb-1">هدف زبان‌آموز:</strong>
                        <p className="text-gray-400">{story.target}</p>
                      </div>

                      <div className="border-t border-white/5 pt-2">
                        <strong className="text-red-400/80 text-[11px] block mb-1">مشکل اساسی در حین آموزش:</strong>
                        <p className="text-gray-400 leading-relaxed text-justify">{story.problem}</p>
                      </div>

                      <div className="border-t border-white/5 pt-2">
                        <strong className="text-champagne-gold text-[11px] block mb-1">مسیر طی شده در آکادمی:</strong>
                        <p className="text-gray-300 leading-relaxed text-justify">{story.pathway}</p>
                      </div>
                    </div>

                  </div>

                  {/* Verbal Testimonial Box */}
                  <div className="pt-4 border-t border-white/5 relative">
                    <Quote className="w-8 h-8 text-champagne-gold/5 absolute -top-1 -left-2" />
                    <p className="text-xs text-gray-300 italic leading-relaxed text-justify relative z-10">
                      &quot;{story.testimonial}&quot;
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Smooth overlay gradient to fade out at the bottom - Clear at top, completely faded at bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-dark/70 to-navy-dark pointer-events-none z-10" />
          </div>

          {/* Dynamic button to navigate to the full success stories page, floating on top of faded cards */}
          {onGoToSuccessStories && (
            <div className="absolute inset-x-0 bottom-[140px] flex justify-center items-center z-20 pointer-events-auto">
              <button
                onClick={onGoToSuccessStories}
                className="inline-flex items-center gap-3 bg-gradient-to-l from-champagne-gold to-champagne-dark hover:from-champagne-light hover:to-champagne-gold text-navy-dark font-extrabold text-xs md:text-sm px-10 py-5 rounded-2xl transition-all duration-300 shadow-2xl gold-glow hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <span>مشاهده تمامی کارنامه‌های رسمی داوطلبان</span>
                <ChevronLeft className="w-5 h-5 shrink-0" />
              </button>
            </div>
          )}
        </div>

        {/* Verifiable Stats Bar inside Social Proof */}
        <div className="bg-gradient-to-tr from-navy-card to-navy-light border-2 border-champagne-gold/30 rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center select-none shadow-2xl gold-glow mt-16">
          <div className="space-y-1 border-b md:border-b-0 md:border-l border-white/10 pb-4 md:pb-0">
            <span className="text-gray-400 text-xs block font-semibold">بخش آماری داوطلبان</span>
            <div className="text-3xl font-black font-mono text-champagne-gold">+۱,۲۰۰</div>
            <p className="text-[11px] text-gray-400">داوطلب متخصص فارغ‌التحصیل شده</p>
          </div>

          <div className="space-y-1 border-b md:border-b-0 md:border-l border-white/10 pb-4 md:pb-0">
            <span className="text-gray-400 text-xs block font-semibold">درصد موفقیت آیلتس‌آموزان</span>
            <div className="text-3xl font-black font-mono text-emerald-400">۹۴%</div>
            <p className="text-[11px] text-gray-400">رسیدن به Band هدف مکتوب</p>
          </div>

          <div className="space-y-1">
            <span className="text-gray-400 text-xs block font-semibold">رضایت کلی داوطلبان</span>
            <div className="text-3xl font-black font-mono text-white">۴.۹ / ۵</div>
            <div className="flex justify-center items-center gap-0.5 text-champagne-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-champagne-gold" />
              ))}
            </div>
          </div>
        </div>

        {/* Success CTA links */}
        <div className="text-center mt-12">
          <button
            onClick={() => {
              onTrack('testiSlider');
              onStartAssessment();
            }}
            className="inline-flex items-center gap-1.5 text-xs text-champagne-gold hover:text-champagne-light font-bold border-b border-champagne-gold hover:border-champagne-light pb-1 transition-all cursor-pointer"
          >
            جزو داستان بعدی موفقیت باشید - شروع ارزیابی مسیر
            <ChevronLeft className="w-4 h-4 text-champagne-gold" />
          </button>
        </div>

      </div>

      {/* Modal Popup verified TRF details */}
      <AnimatePresence>
        {selectedStoryForCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ direction: 'rtl' }}
            className="fixed inset-0 z-50 overflow-y-auto bg-navy-dark/95 backdrop-blur-md"
          >
            {/* Scrollable inner wrapper to avoid flex scroll truncation */}
            <div className="min-h-full flex items-center justify-center p-3 sm:p-6 relative">
              {/* Modal backdrop click closer */}
              <div 
                className="absolute inset-0 cursor-pointer" 
                onClick={() => setSelectedStoryForCert(null)} 
              />

              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="bg-zinc-100 text-slate-800 w-full max-w-xl rounded-2xl shadow-2xl border-4 border-champagne-gold overflow-hidden relative z-10 font-sans my-4"
              >
              {/* Close button */}
              <button 
                onClick={() => setSelectedStoryForCert(null)}
                className="absolute top-4 left-4 p-2 bg-slate-200 hover:bg-red-500 hover:text-white rounded-full transition-all text-slate-600 z-20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="bg-slate-800 text-white p-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-emerald-600 relative overflow-hidden text-right">
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-emerald-600/10 skew-x-12 pointer-events-none" />
                <div className="space-y-0.5 relative z-10">
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest font-mono block">OFFICIAL CREDENTIAL VERIFICATION</span>
                  <h3 className="text-base md:text-lg font-black text-white">سامانه استعلام و اصالت کارنامه رسمی</h3>
                </div>
                <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold font-mono px-3 py-1 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-auto relative z-10">
                  <ShieldCheck className="w-4 h-4" />
                  <span>VALID TRF</span>
                </div>
              </div>

              {/* Page Body */}
              <div className="p-5 md:p-6 space-y-5 text-right relative overflow-hidden bg-orange-50/10">
                <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

                <div className="bg-white p-2 rounded-xl shadow-inner border border-slate-200 overflow-hidden">
                  <img 
                    src={selectedStoryForCert.certificateUrl || "/morteza-rezaeifar-certificate.jpg"} 
                    alt={`کارنامه رسمی ${selectedStoryForCert.name}`} 
                    className="w-full h-auto max-h-[70vh] rounded-lg object-contain mx-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button 
                    onClick={() => setSelectedStoryForCert(null)}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-[10px] p-2.5 px-5 rounded-lg transition-all cursor-pointer"
                  >
                    بستن برگه کارنامه
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
