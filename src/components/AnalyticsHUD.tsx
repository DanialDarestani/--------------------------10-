import { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Clock, Layers, MousePointer, Users, Sparkles } from 'lucide-react';
import { TrackingSignal } from '../types';
import { listenToGlobalSummary } from '../firebase';

interface AnalyticsHUDProps {
  signals: TrackingSignal;
}

export default function AnalyticsHUD({ signals }: AnalyticsHUDProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'local' | 'global'>('local');
  const [globalStats, setGlobalStats] = useState<any>(null);

  // Listen in real-time to global analytics summary
  useEffect(() => {
    const unsubscribe = listenToGlobalSummary((data) => {
      if (data) {
        setGlobalStats(data);
      }
    });
    return () => unsubscribe();
  }, []);

  const totalClicks = Object.values(signals.clicks).reduce((a, b) => a + b, 0);

  // Compute global aggregates safely
  const globalSessions = globalStats?.totalSessions || 1;
  const avgScrollDepth = globalStats
    ? Math.min(100, Math.round(globalStats.scrollDepthSum / globalSessions))
    : 0;
  const avgTimeOnPageSecs = globalStats
    ? Math.round(globalStats.timeOnPageSum / globalSessions)
    : 0;
  const avgTimeMins = Math.floor(avgTimeOnPageSecs / 60);
  const avgTimeSecs = avgTimeOnPageSecs % 60;

  return (
    <div className="fixed bottom-6 left-6 z-50 font-sans" dir="rtl">
      {/* Floating Button */}
      <button
        id="analytics-hud-toggle"
        onClick={() => {
          setIsOpen(!isOpen);
        }}
        className="w-14 h-14 bg-gradient-to-tr from-navy-light to-navy-card border-2 border-champagne-gold rounded-full flex items-center justify-center text-champagne-gold hover:text-champagne-light shadow-lg gold-glow cursor-pointer transition-all duration-300 hover:scale-110 relative"
        title="داشبورد پایش سیگنال‌های تعاملی آکادمی"
      >
        <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-[10px] flex items-center justify-center font-bold font-mono">
          {activeTab === 'local' ? totalClicks : (globalStats?.totalSessions || 0)}
        </span>
        <Activity className="w-6 h-6 animate-pulse" />
      </button>

      {/* Analytics Dashboard Panel */}
      {isOpen && (
        <div className="absolute bottom-18 left-0 bg-navy-deep border-2 border-champagne-gold rounded-2xl w-80 md:w-96 shadow-2xl overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-gradient-to-l from-navy-card to-navy-deep border-b border-champagne-gold/30 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="text-champagne-gold w-5 h-5" />
              <h4 className="font-bold text-champagne-light text-xs md:text-sm">پنل هوشمند رصد رفتار کاربر (ED)</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[9px] text-emerald-400 font-mono font-bold">LIVE SYNCED</span>
            </div>
          </div>

          {/* Tab Selector Nav */}
          <div className="flex border-b border-white/5 bg-navy-dark/40 p-1">
            <button
              onClick={() => setActiveTab('local')}
              className={`flex-1 py-2 text-center text-xs font-bold transition-all rounded-lg cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'local'
                  ? 'bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <MousePointer className="w-3.5 h-3.5" />
              رفتار شما
            </button>
            <button
              onClick={() => setActiveTab('global')}
              className={`flex-1 py-2 text-center text-xs font-bold transition-all rounded-lg cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'global'
                  ? 'bg-gradient-to-l from-champagne-gold to-champagne-dark text-navy-dark shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              میانگین تجمعی جامعه
            </button>
          </div>

          {activeTab === 'local' ? (
            /* Tab 1: LOCAL USER METRICS */
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5">
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-1">
                    <Layers className="w-3.5 h-3.5 text-champagne-gold" />
                    <span>عمق اسکرول شما</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-white font-mono">{signals.scrollDepth}</span>
                    <span className="text-neutral-400 text-[10px]">%</span>
                  </div>
                  <div className="w-full bg-navy-light h-1 rounded-full overflow-hidden mt-1.5">
                    <div 
                      className="bg-champagne-gold h-full transition-all duration-300" 
                      style={{ width: `${signals.scrollDepth}%` }}
                    />
                  </div>
                </div>

                <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5">
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-1">
                    <Clock className="w-3.5 h-3.5 text-champagne-gold" />
                    <span>زمان ماندگاری</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-white font-mono">
                      {Math.floor(signals.timeOnPage / 60)}:{(signals.timeOnPage % 60).toString().padStart(2, '0')}
                    </span>
                    <span className="text-neutral-400 text-[10px]">دقیقه</span>
                  </div>
                  <span className="text-[9px] text-gray-400 block mt-1.5">به‌صورت زنده در این تب</span>
                </div>
              </div>

              <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5">
                <div className="flex items-center justify-between text-[11px] text-gray-400 mb-1">
                  <div className="flex items-center gap-1.5">
                    <MousePointer className="w-3.5 h-3.5 text-champagne-gold" />
                    <span>ثبت رویدادهای کلیک فیدبک</span>
                  </div>
                  <span className="font-mono text-champagne-gold font-bold">{totalClicks} کلیک</span>
                </div>
                <div className="grid grid-cols-3 gap-1 mt-2 text-[9px] font-mono">
                  <div className="bg-navy-dark/60 p-1.5 rounded text-center">
                    <div className="text-gray-400">کلیک هیرو</div>
                    <div className="text-white font-bold mt-0.5">{signals.clicks.heroCta}</div>
                  </div>
                  <div className="bg-navy-dark/60 p-1.5 rounded text-center">
                    <div className="text-gray-400">پست دپارتمان</div>
                    <div className="text-white font-bold mt-0.5">
                      {signals.clicks.pathAcademic + signals.clicks.pathGeneral + signals.clicks.pathRetake}
                    </div>
                  </div>
                  <div className="bg-navy-dark/60 p-1.5 rounded text-center">
                    <div className="text-gray-400">سوالات متداول</div>
                    <div className="text-white font-bold mt-0.5">{signals.faqsOpened.size} بار</div>
                  </div>
                </div>
              </div>

              <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 block">وضعیت سنجش عارضه‌یابی دیجیتال</span>
                  <span className="text-xs font-bold text-champagne-light">
                    {signals.currentDiagnosticStep === 0 
                      ? "هنوز شروع نشده" 
                      : signals.currentDiagnosticStep >= 4 
                      ? "تحلیل جامع انجام شد" 
                      : `مرحله ${signals.currentDiagnosticStep} از ۴`}
                  </span>
                </div>
                {signals.assessmentScore > 0 && (
                  <div className="bg-gradient-to-tr from-champagne-gold to-champagne-dark text-navy-dark p-2 rounded-lg font-bold text-center">
                    <div className="text-[9px] uppercase tracking-wider">نمره هدف</div>
                    <div className="text-sm font-mono">{signals.assessmentScore}</div>
                  </div>
                )}
              </div>

              <div className="max-h-24 overflow-y-auto text-[10px] space-y-1 pr-1 bg-navy-dark/50 p-2 rounded border border-white/5">
                <div className="text-slate-400 border-b border-white/5 pb-1 font-bold flex justify-between">
                  <span>سیگنال ارسال شده</span>
                  <span>وضعیت</span>
                </div>
                <div className="flex justify-between items-center text-gray-300">
                  <span>آغاز ردیابی آکادمی تخصصی</span>
                  <span className="text-emerald-400">✓ فعال</span>
                </div>
                {signals.clicks.heroCta > 0 && (
                  <div className="flex justify-between items-center text-gray-300">
                    <span>درخواست رایگان ارزیابی</span>
                    <span className="text-champagne-gold">✓ {signals.clicks.heroCta} ثبت</span>
                  </div>
                )}
                {(signals.clicks.pathAcademic > 0 || signals.clicks.pathGeneral > 0 || signals.clicks.pathRetake > 0) && (
                  <div className="flex justify-between items-center text-gray-300">
                    <span>انتخاب مسیر دپارتمانی</span>
                    <span className="text-champagne-gold">✓ ثبت شد</span>
                  </div>
                )}
                {signals.clicks.consultBook > 0 && (
                  <div className="flex justify-between items-center text-gray-300">
                    <span>ثبت مشاوره تلفنی</span>
                    <span className="text-emerald-400 font-bold">✓ موفق</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Tab 2: GLOBAL AUDIENCE AVERAGE REPORTS */
            <div className="p-4 space-y-3">
              {!globalStats ? (
                <div className="text-center py-6 space-y-2">
                  <div className="w-6 h-6 border-2 border-champagne-gold border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs text-gray-400 font-sans">در حال بارگزاری آمار زنده دیتابیس ابری...</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-1">
                        <Layers className="w-3.5 h-3.5 text-champagne-gold" />
                        <span>میانگین عمق اسکرول</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold text-white font-mono">{avgScrollDepth}</span>
                        <span className="text-neutral-400 text-[10px]">%</span>
                      </div>
                      <div className="w-full bg-navy-light h-1 rounded-full overflow-hidden mt-1.5">
                        <div 
                          className="bg-emerald-500 h-full transition-all duration-300" 
                          style={{ width: `${avgScrollDepth}%` }}
                        />
                      </div>
                    </div>

                    <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 mb-1">
                        <Clock className="w-3.5 h-3.5 text-champagne-gold" />
                        <span>زمان ماندگاری میانگین</span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold text-white font-mono">
                          {avgTimeMins}:{avgTimeSecs.toString().padStart(2, '0')}
                        </span>
                        <span className="text-neutral-400 text-[10px]">دقیقه</span>
                      </div>
                      <span className="text-[8px] text-gray-400 block mt-1.5">حجم کل بازدید‌کنندگان سایت</span>
                    </div>
                  </div>

                  {/* Visitor summary count */}
                  <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-champagne-gold" />
                      <span className="text-xs text-gray-300">کل جلسات تعاملی یکتا (دیتابیس)</span>
                    </div>
                    <span className="text-base font-bold font-mono text-champagne-light">{globalStats.totalSessions} جلسه</span>
                  </div>

                  {/* CTR Button analysis summary listing */}
                  <div className="bg-navy-card/50 p-3 rounded-lg border border-white/5 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-gray-400 pb-1 border-b border-white/5">
                      <Sparkles className="w-3.5 h-3.5 text-champagne-gold animate-bounce" />
                      <span>کل میزان کلیک‌های ارزشی هدف کاربران (KPI)</span>
                    </div>

                    <div className="space-y-1.5 text-[10px] font-sans">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">درخواست ارزیابی در بخش هیرو</span>
                        <span className="font-mono text-white font-bold">{globalStats.heroCtaClicks || 0} کلیک</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">کیک دکمه‌های مسیرهای آموزشی (IELTS)</span>
                        <span className="font-mono text-white font-bold">{(globalStats.pathAcademicClicks || 0) + (globalStats.pathGeneralClicks || 0) + (globalStats.pathRetakeClicks || 0)} بار</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">ثبت فرم رزرو نهایی مشاوره تلفنی</span>
                        <span className="font-mono text-emerald-400 font-bold">{globalStats.consultBookClicks || 0} ثبت موفق</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400">باز کردن تب‌های سوالات متداول FAQ</span>
                        <span className="font-mono text-white font-bold">{globalStats.faqOpensClicks || 0} باز شده</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="p-4 bg-navy-dark/20 border-t border-white/5 text-center">
            <p className="text-[9px] text-gray-500 font-sans leading-relaxed">
              توسعه داده شده با کوئری‌های تعاملی امن و فرآیند پایش غیرتهاجمی و تجمعی بر بستر پایگاه‌داده Firestore.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
