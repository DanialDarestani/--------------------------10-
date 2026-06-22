import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';
import { ALL_FAQS as faqs, FAQ_CATEGORIES } from '../data/faqs';

interface FaqSectionProps {
  onTrack: (type: 'faqOpens') => void;
}

export default function FaqSection({ onTrack }: FaqSectionProps) {
  const [openId, setOpenId] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState(5);

  const handleToggle = (id: number) => {
    onTrack('faqOpens');
    setOpenId(openId === id ? null : id);
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setVisibleCount(5);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setVisibleCount(5);
  };

  // Live searching and category filtering logic
  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const displayedFaqs = filteredFaqs.slice(0, visibleCount);

  return (
    <section className="py-20 bg-navy-dark font-sans relative text-right">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-navy-light/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        
        {/* Title */}
        <div className="text-center space-y-3 mb-10">
          <div className="text-xs text-champagne-gold font-bold uppercase tracking-wider">رفع تردیدها و پاسخ به سوالات کلیدی</div>
          <h2 className="text-3xl font-extrabold text-white">پاسخ به سوالات متداول داوطلبان آیلتس</h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-md mx-auto">
            پاسخ موشکافانه به پرتکرارترین سؤالاتی که در جلسه شروع ارزیابی آکادمی از ما می‌پرسند.
          </p>
        </div>

        {/* Dynamic Live Search input tool and filter buttons */}
        <div className="space-y-6 mb-8">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="جستجو در بین سوالات داوطلبان آیلتس..."
              className="w-full bg-navy-card border-2 border-white/5 focus:border-champagne-gold px-12 py-3 rounded-xl text-sm outline-none transition-all placeholder-gray-500 text-right"
            />
            <Search className="w-5 h-5 text-gray-500 absolute top-3.5 right-4" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1.5 text-[10px] md:text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                  activeCategory === cat.id 
                    ? 'bg-navy-light text-champagne-gold border-champagne-gold font-bold shadow-[0_0_15px_rgba(212,175,55,0.15)]' 
                    : 'bg-navy-card/45 text-gray-400 border-white/5 hover:border-white/10 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {displayedFaqs.length > 0 ? (
            displayedFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`border rounded-xl transition-all duration-300 ${
                    isOpen 
                      ? 'bg-navy-card/70 border-champagne-gold/60 gold-glow' 
                      : 'bg-navy-card/30 border-white/5 hover:border-white/15'
                  }`}
                >
                  <button
                    onClick={() => handleToggle(faq.id)}
                    className="w-full text-right p-4 flex items-center justify-between gap-4 outline-none cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-champagne-gold shrink-0" />
                      <span className="font-bold text-xs md:text-sm text-white select-text">
                        {faq.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-champagne-gold shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-12 pb-5 text-xs text-gray-300 leading-relaxed text-justify border-t border-white/5 pt-3 animate-fade-in select-text">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              )
            })
          ) : (
            <div className="text-center py-10 text-gray-400 text-xs">
              مطلبی منطبق با کلمات سرچ شده یافت نشد. می‌توانید با پشتیبانی رزرو مشاوره بگیرید.
            </div>
          )}
        </div>

        {/* Show More / Show Less Pagination Control */}
        {filteredFaqs.length > 5 && (
          <div className="flex justify-center gap-3 mt-8">
            {visibleCount < filteredFaqs.length ? (
              <button
                onClick={() => setVisibleCount(prev => Math.min(prev + 5, filteredFaqs.length))}
                className="px-6 py-2.5 bg-navy-card hover:bg-navy-light text-champagne-gold border border-champagne-gold/30 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer gold-glow hover:scale-105"
              >
                <span>نمایش سوالات بیشتر</span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </button>
            ) : null}
            {visibleCount > 5 && (
              <button
                onClick={() => setVisibleCount(5)}
                className="px-6 py-2.5 bg-navy-card hover:bg-navy-light text-gray-400 hover:text-white border border-white/5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>نمایش کمتر</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
