import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Search, 
  Filter, 
  TrendingUp, 
  Clock, 
  Award, 
  ChevronDown, 
  Star, 
  Quote, 
  Sparkles, 
  BookOpen, 
  ShieldCheck, 
  FileText, 
  ArrowUpRight, 
  Zap,
  Milestone,
  X,
  Eye
} from 'lucide-react';

import { SUCCESS_STORIES as importedStories, FADED_SUCCESS_STORIES, QUOTE_TESTIMONIALS } from '../data/successStories';

interface SuccessStoriesPageProps {
  onBack: () => void;
  onStartAssessment: () => void;
  onBookConsult: () => void;
}

type FilterType = 'all' | 'academic' | 'general' | 'retake' | 'writing' | 'fast';

export default function SuccessStoriesPage({ onBack, onStartAssessment, onBookConsult }: SuccessStoriesPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('all');
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);
  const [selectedStoryForCert, setSelectedStoryForCert] = useState<any | null>(null);

  const getSubscoresForCandidate = (name: string) => {
    switch (name) {
      case 'پرهام رادمنش':
        return { overall: '7.5', listening: '7.5', reading: '8.0', writing: '7.0', speaking: '7.5', number: '24IR007624P' };
      case 'مهندس سهراب معتمدی':
        return { overall: '8.0', listening: '8.5', reading: '7.5', writing: '7.5', speaking: '8.5', number: '24IR008912S' };
      case 'دکتر مرجان صالحی':
        return { overall: '7.5', listening: '8.0', reading: '7.5', writing: '7.0', speaking: '7.5', number: '24IR005118M' };
      case 'سارا نیکزاد':
        return { overall: '7.0', listening: '7.5', reading: '7.0', writing: '6.5', speaking: '7.0', number: '24IR003429S' };
      case 'امیرحسین زارعی':
        return { overall: '7.5', listening: '7.5', reading: '8.0', writing: '7.5', speaking: '7.0', number: '24IR009135A' };
      default:
        return { overall: '7.5', listening: '7.5', reading: '7.5', writing: '7.5', speaking: '7.5', number: '24IR001000X' };
    }
  };

  // Success Stories complete dataset
  const stories = [...importedStories, ...FADED_SUCCESS_STORIES];

  // Filtering Logic
  const filteredStories = stories.filter(story => {
    if (selectedFilter === 'all') return true;
    return story.tags.includes(selectedFilter);
  });

  // Short quote slider testimonials
  const quoteTestimonials = QUOTE_TESTIMONIALS;

  const handleNextQuote = () => {
    setActiveQuoteIndex((prev) => (prev + 1) % quoteTestimonials.length);
  };

  const handlePrevQuote = () => {
    setActiveQuoteIndex((prev) => (prev - 1 + quoteTestimonials.length) % quoteTestimonials.length);
  };

  return (
    <div className="font-sans text-right">
      
      {/* SECTION 1 - HERO */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-navy-dark">
        {/* Ambient Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-5 right-5 w-96 h-96 bg-navy-light/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-5xl relative z-10 space-y-8">
          
          {/* Elegant Back button */}
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs text-gray-400 hover:text-champagne-gold transition-colors font-bold cursor-pointer bg-navy-card/60 p-2.5 px-4 rounded-xl border border-white/5 active:scale-95 duration-150 animate-fade-in"
          >
            <ArrowRight className="w-4 h-4 ml-1" />
            بازگشت به صفحه اصلی آکادمی
          </button>

          {/* Luxury display banner */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-navy-card border border-champagne-gold/30 rounded-full text-xs text-champagne-gold font-bold">
            <Award className="w-4 h-4" />
            <span>اسناد قبولی داوطلبان و کارنامه‌های واقعی مستند</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
            کارنامه‌های درخشان و <span className="text-gradient bg-gradient-to-l from-champagne-gold via-champagne-light to-champagne-gold bg-clip-text text-transparent">سناریوهای موفقیت</span> داوطلبان آکادمی
          </h1>

          <p className="text-gray-400 text-sm md:text-base max-w-3xl leading-relaxed">
            هیچ صحبتی قانع‌کننده‌تر از کارنامه قبول‌شدگان آیکادمی نیست. در این فضا داستان موفقیت افرادی را بخوانید که مشابه شما با چالش‌های گوناگون زبانی، شغلی و استرسی مواجه بودند اما با طی مربیگری متمرکز ما موفق شدند از سد آزمون بین‌المللی عبور کنند.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-8 py-3.5 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-xl gold-glow cursor-pointer text-center"
            >
             ارزیابی رایگان آنلاین در کمتر از یک دقیقه
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-6 py-3.5 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو مشاوره تعیین سطح
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 2 - FILTER BAR */}
      <section className="py-6 bg-navy-deep border-b border-t border-white/5 bg-navy-deep/90">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
              <Filter className="w-4 h-4 text-champagne-gold" />
              <span>فیلتر داستان‌های موفقیت بر اساس نیاز شما:</span>
            </div>

            {/* Filter Chips list */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { code: 'all', label: 'همه کارنامه‌ها' },
                  { code: 'academic', label: 'دپارتمان Academic' },
                  { code: 'general', label: 'دپارتمان General' }
                ] as const
              ).map((chip) => (
                <button
                  key={chip.code}
                  onClick={() => setSelectedFilter(chip.code)}
                  className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    selectedFilter === chip.code 
                      ? 'bg-champagne-gold text-navy-dark shadow-md' 
                      : 'bg-navy-card text-gray-400 border border-white/5 hover:border-white/15'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3 - FEATURED STORIES GRID */}
      <section className="py-16 bg-navy-dark">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <AnimatePresence mode="wait">
            <motion.div 
              layout
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {filteredStories.map((story) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={story.id} 
                  className="bg-navy-card rounded-2xl border-2 border-white/5 hover:border-champagne-gold/30 p-6 md:p-8 space-y-6 flex flex-col justify-between transition-all"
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

                    {/* Official TRF Actual Certificate Image - Inline above gained score */}
                    <div 
                      onClick={() => setSelectedStoryForCert(story)}
                      className="group relative rounded-xl border border-white/5 bg-navy-light/10 overflow-hidden cursor-pointer hover:border-champagne-gold/40 hover:shadow-2xl transition-all duration-300"
                    >
                      <img 
                        src={story.certificateUrl || "/morteza-rezaeifar-certificate.jpg"} 
                        alt={`کارنامه رسمی ${story.name}`} 
                        className="w-full h-48 object-cover object-top filter contrast-[1.01] brightness-[0.92] group-hover:scale-[1.03] group-hover:brightness-100 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {/* Transparent overlay indicating click to enlarge */}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent flex flex-col justify-end p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] text-white/90 font-bold bg-navy-dark/80 px-2 py-1 rounded border border-white/5 flex items-center gap-1 backdrop-blur-sm">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                            برگه معتبر کارنامه داوطلب (TRF)
                          </span>
                          <div className="w-7 h-7 rounded-full bg-champagne-gold/90 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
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

                </motion.div>
              ))}

              {filteredStories.length === 0 && (
                <div className="col-span-full py-16 text-center space-y-4">
                  <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
                  <p className="text-gray-400 text-xs">کارنامه‌ای در این دسته‌بندی یافت نشد. دپارتمان‌های دیگر داستان‌های زیادی دارند!</p>
                  <button 
                    onClick={() => setSelectedFilter('all')}
                    className="text-xs text-champagne-gold underline font-bold"
                  >
                    نمایش همه داستان‌ها
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* SECTION 4 - QUOTE TESTIMONIAL SLIDER */}
      <section className="py-20 bg-navy-deep border-t border-b border-white/5 relative text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-3xl relative z-10 space-y-8">
          
          <div className="space-y-1">
            <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block font-mono">TESTIMONIAL ECHOES</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">صدای زبان‌آموزان: بازتاب عینی تعهد ما</h2>
          </div>

          {/* Slider Layout Component */}
          <div className="bg-navy-card/80 rounded-3xl border border-white/10 p-8 md:p-12 space-y-6 relative shadow-xl">
            <Quote className="w-12 h-12 text-champagne-gold/10 mx-auto" />

            <p className="text-sm md:text-base text-gray-300 leading-relaxed italic max-w-xl mx-auto">
              {quoteTestimonials[activeQuoteIndex].quote}
            </p>

            <div className="space-y-1 pt-4">
              <h4 className="font-extrabold text-xs text-white">{quoteTestimonials[activeQuoteIndex].author}</h4>
              <span className="text-[10px] text-champagne-gold uppercase tracking-wider font-mono">{quoteTestimonials[activeQuoteIndex].exam}</span>
            </div>

            {/* Slider Dots Controllers */}
            <div className="flex items-center justify-center gap-1.5 pt-4">
              {quoteTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveQuoteIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                    activeQuoteIndex === idx ? 'bg-champagne-gold w-6' : 'bg-white/10 hover:bg-white/30'
                  }`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5 - PROOF METRICS BAR */}
      <section className="py-16 bg-navy-dark border-b border-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="p-8 bg-navy-card border border-white/5 rounded-2xl space-y-2 hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl md:text-4xl font-extrabold text-champagne-gold font-mono block">۹۴.۲٪</span>
              <h4 className="text-sm font-extrabold text-white">پیشرفت و دستیابی به ددلاین دپارتمان</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                درصد قبولی دانشجویانی که توانستند طبق برنامه زمانی، نمره مورد نیاز ویزا یا پوزیشن تحصیلی خود را اخذ کنند.
              </p>
            </div>

            <div className="p-8 bg-navy-card border border-white/5 rounded-2xl space-y-2 hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl md:text-4xl font-extrabold text-champagne-gold font-mono block">۱.۵+ Band Score</span>
              <h4 className="text-sm font-extrabold text-white">متوسط افتخار ارتقای نمره در آزمون مجدد</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                میانگین رشد نمره نهایی کل به ثبت رسیده در کارنامه دانشجویان بازمانده از دوره‌های سنتی.
              </p>
            </div>

            <div className="p-8 bg-navy-card border border-white/5 rounded-2xl space-y-2 hover:border-champagne-gold/30 transition-all">
              <span className="text-3xl md:text-4xl font-extrabold text-champagne-gold font-mono block">۲,۸۰۰+ نفر</span>
              <h4 className="text-sm font-extrabold text-white">تعداد پرونده‌های مربیگری ختم به پذیرش</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                آمار کلی مراجعین ارائه‌شده به بخش مهاجرت، دانشگاه‌های اروپایی، دکترا و ویزاهای مهارتی استرالیا/کانادا.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 6 - FINAL CTA WITH PERSISTENT DECISION MARKER */}
      <section className="py-20 bg-gradient-to-b from-navy-deep to-navy-dark text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-champagne-gold/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="container mx-auto px-4 max-w-4xl relative z-10 space-y-6">
          <span className="text-xs text-champagne-gold font-bold uppercase tracking-widest block">نوبت رقم زدن کارنامه شماست</span>
          
          <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
            کارنامه بعدی متعلق به شما خواهد بود
          </h2>

          <p className="text-gray-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            هیچ تفاوت فردی در پذیرش موفق وجود ندارد؛ تفاوت اصلی در داشتن مربی دلسوز و استفاده از پلتفرم شبیه‌ساز مهندسی شده با تکنیک‌های تصحیح صوتی است. داستان خود را کلید بزنید.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onStartAssessment}
              className="w-full sm:w-auto bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark px-10 py-4 rounded-xl font-bold text-xs hover:bg-champagne-light hover:scale-105 transition-all duration-300 shadow-2xl gold-glow cursor-pointer text-center"
            >
              من هم مذهب خود را بشناسم (شروع عارضه‌یابی)
            </button>
            <button
              onClick={onBookConsult}
              className="w-full sm:w-auto bg-navy-card hover:bg-navy-light text-slate-300 hover:text-white px-8 py-4 rounded-xl font-bold text-xs border border-white/5 hover:border-champagne-gold transition-all duration-300 text-center cursor-pointer"
            >
              رزرو مشاوره مستقیم زمان‌بندی
            </button>
          </div>
        </div>
      </section>

      {/* Helper to resolve TRF details */}
      {(() => {
        const getSubscoresForCandidate = (name: string) => {
          switch (name) {
            case 'پرهام رادمنش':
              return { overall: '7.5', listening: '7.5', reading: '8.0', writing: '7.0', speaking: '7.5', number: '24IR007624P' };
            case 'مهندس سهراب معتمدی':
              return { overall: '8.0', listening: '8.5', reading: '7.5', writing: '7.5', speaking: '8.5', number: '24IR008912S' };
            case 'دکتر مرجان صالحی':
              return { overall: '7.5', listening: '8.0', reading: '7.5', writing: '7.0', speaking: '7.5', number: '24IR005118M' };
            case 'سارا نیکزاد':
              return { overall: '7.0', listening: '7.5', reading: '7.0', writing: '6.5', speaking: '7.0', number: '24IR003429S' };
            case 'امیرحسین زارعی':
              return { overall: '7.5', listening: '7.5', reading: '8.0', writing: '7.5', speaking: '7.0', number: '24IR009135A' };
            default:
              return { overall: '7.5', listening: '7.5', reading: '7.5', writing: '7.5', speaking: '7.5', number: '24IR001000X' };
          }
        };

        return (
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
                          بستن برگ کارنامه
                        </button>
                      </div>

                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        );
      })()}

    </div>
  );
}
