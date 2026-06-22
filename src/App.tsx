import { useState, useEffect, useRef } from 'react';
import { Award, ShieldAlert, Phone, HelpCircle, Calendar, Users, Target, Compass, Sparkles, CheckCircle2, ChevronLeft, Clock, MapPin, Smile, Menu, X, Send, Instagram, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TrackingSignal } from './types';
import AnalyticsHUD from './components/AnalyticsHUD';
import Hero from './components/Hero';
import PathSelector from './components/PathSelector';
import ProblemRecognition from './components/ProblemRecognition';
import HowItWorks from './components/HowItWorks';
import SocialProof from './components/SocialProof';
import ProgramsOverview from './components/ProgramsOverview';
import FaqSection from './components/FaqSection';
import DirectCallCTA from './components/DirectCallCTA';
import AssessmentForm from './components/AssessmentForm';
import Logo from './components/Logo';
import AcademicPage from './components/AcademicPage';
import GeneralPage from './components/GeneralPage';
import HowItWorksPage from './components/HowItWorksPage';
import SuccessStoriesPage from './components/SuccessStoriesPage';
import AdminDashboard from './components/AdminDashboard';
import ArticlesPage from './components/ArticlesPage';
import { submitBooking, initTrackingSession, updateSessionDocs } from './firebase';

export default function App() {
  // Page Controller / Custom History Router supporting deep linking & SEO indexation
  const [currentPage, setCurrentPageState] = useState<'home' | 'academic' | 'general' | 'how-it-works' | 'success-stories' | 'articles' | 'admin'>(() => {
    const routeMap: Record<string, 'home' | 'academic' | 'general' | 'how-it-works' | 'success-stories' | 'articles' | 'admin'> = {
      '/academic': 'academic',
      '/general': 'general',
      '/how-it-works': 'how-it-works',
      '/success-stories': 'success-stories',
      '/articles': 'articles',
      '/admin': 'admin'
    };
    if (window.location.pathname.startsWith('/articles')) {
      return 'articles';
    }
    return routeMap[window.location.pathname] || 'home';
  });

  const setCurrentPage = (page: 'home' | 'academic' | 'general' | 'how-it-works' | 'success-stories' | 'articles' | 'admin') => {
    let targetPath = '/';
    if (page === 'academic') targetPath = '/academic';
    else if (page === 'general') targetPath = '/general';
    else if (page === 'how-it-works') targetPath = '/how-it-works';
    else if (page === 'success-stories') targetPath = '/success-stories';
    else if (page === 'articles') targetPath = '/articles';
    else if (page === 'admin') targetPath = '/admin';

    if (window.location.pathname !== targetPath && !(page === 'articles' && window.location.pathname.startsWith('/articles/'))) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPageState(page);
  };

  useEffect(() => {
    const handlePopState = () => {
      const routeMap: Record<string, 'home' | 'academic' | 'general' | 'how-it-works' | 'success-stories' | 'articles' | 'admin'> = {
        '/academic': 'academic',
        '/general': 'general',
        '/how-it-works': 'how-it-works',
        '/success-stories': 'success-stories',
        '/articles': 'articles',
        '/admin': 'admin'
      };
      if (window.location.pathname.startsWith('/articles')) {
        setCurrentPageState('articles');
      } else {
        setCurrentPageState(routeMap[window.location.pathname] || 'home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Modal controllers
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [selectedPathContext, setSelectedPathContext] = useState<'academic' | 'general' | 'retake' | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Unified global tracking signals state for section 8 tracking KPI visualization
  const [signals, setSignals] = useState<TrackingSignal>({
    clicks: {
      heroCta: 0,
      pathAcademic: 0,
      pathGeneral: 0,
      pathRetake: 0,
      problemSolved: 0,
      worksCta: 0,
      testiSlider: 0,
      programDetails: 0,
      faqOpens: 0,
      finalCta: 0,
      consultBook: 0
    },
    scrollDepth: 0,
    faqsOpened: new Set<number>(),
    currentDiagnosticStep: 0,
    assessmentScore: 0,
    timeOnPage: 0
  });

  // Booking Scheduler State transitioned to Direct Call Invitation

  // Keep latest signals updated in a ref to avoid stale closure state in the interval sync
  const latestSignalsRef = useRef<TrackingSignal>(signals);
  useEffect(() => {
    latestSignalsRef.current = signals;
  }, [signals]);

  const sessionIdRef = useRef<string>('');
  
  // Last pushed values to calculate atomic differences
  const lastSentScrollDepth = useRef<number>(0);
  const lastSentTimeOnPage = useRef<number>(0);
  const lastSentClicks = useRef<Record<string, number>>({
    heroCta: 0,
    pathAcademic: 0,
    pathGeneral: 0,
    pathRetake: 0,
    problemSolved: 0,
    worksCta: 0,
    testiSlider: 0,
    programDetails: 0,
    faqOpens: 0,
    finalCta: 0,
    consultBook: 0
  });

  // Track & Sync Initialization (Temporarily disabled database tracking to conserve resources)
  useEffect(() => {
    let sessId = sessionStorage.getItem('ielts_academy_session_id');
    if (!sessId) {
      sessId = 'sess_' + Math.random().toString(36).substring(2, 11);
      sessionStorage.setItem('ielts_academy_session_id', sessId);
    }
    sessionIdRef.current = sessId;

    // Trigger Firestore session boot (Disabled)
    /*
    initTrackingSession(sessId).catch((err) => {
      console.error("Failed to initialize visitor tracking session:", err);
    });
    */

    // Run delta syncing interval (Disabled)
    /*
    const syncInterval = setInterval(async () => {
      const activeSessionId = sessionIdRef.current;
      const currentSignals = latestSignalsRef.current;
      if (!activeSessionId || !currentSignals) return;

      const currScr = currentSignals.scrollDepth;
      const currTime = currentSignals.timeOnPage;
      const currClicks = { ...currentSignals.clicks };

      const diffScr = currScr - lastSentScrollDepth.current;
      const diffTime = currTime - lastSentTimeOnPage.current;

      const diffClicks: Record<string, number> = {};
      let hasClickChange = false;

      Object.entries(currClicks).forEach(([key, val]) => {
        const prevVal = lastSentClicks.current[key as keyof typeof lastSentClicks.current] || 0;
        const diffVal = (val as number) - prevVal;
        if (diffVal > 0) {
          diffClicks[key] = diffVal;
          hasClickChange = true;
        }
      });

      // Execute atomic transaction update only if values changed
      if (diffScr > 0 || diffTime > 0 || hasClickChange) {
        try {
          await updateSessionDocs(
            activeSessionId,
            currScr,
            currTime,
            currClicks,
            diffClicks,
            diffScr > 0 ? diffScr : 0,
            diffTime > 0 ? diffTime : 0
          );

          // Update sent checkpoint
          lastSentScrollDepth.current = currScr;
          lastSentTimeOnPage.current = currTime;
          lastSentClicks.current = { ...currClicks };
        } catch (syncErr) {
          console.error("Failed to execute automatic behavioral sync:", syncErr);
        }
      }
    }, 5000);

    return () => clearInterval(syncInterval);
    */
  }, []);

  // Core Track Signal Trigger Helper
  const trackSignal = (type: keyof typeof signals.clicks) => {
    setSignals(prev => {
      const nextClicks = { ...prev.clicks };
      nextClicks[type] = (nextClicks[type] || 0) + 1;
      return {
        ...prev,
        clicks: nextClicks
      };
    });
  };

  // Track Time On Page continuously
  useEffect(() => {
    const timer = setInterval(() => {
      setSignals(prev => ({
        ...prev,
        timeOnPage: prev.timeOnPage + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Track Scroll Depth percentage
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = Math.round((scrollTop / Math.max(docHeight, 1)) * 100);
      setSignals(prev => ({
        ...prev,
        scrollDepth: Math.max(prev.scrollDepth, pct)
      }));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll smoothly to targeted section helper adjusted for sticky header height
  const scrollToIdHelper = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 80; // Adjust for sticky header height
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Reusable intelligent navigation handler with delay to let mobile menu close transition complete
  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    
    // Give mobile menu collapse animation (250ms) time to complete 
    // before executing smooth scroll, ensuring perfect layout recalculation
    const delay = 320; 
    
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        scrollToIdHelper(sectionId);
      }, delay);
    } else {
      setTimeout(() => {
        scrollToIdHelper(sectionId);
      }, delay);
    }
  };

  const handleStartPathAssessment = (id: 'academic' | 'general' | 'retake') => {
    setSelectedPathContext(id);
    setIsAssessmentOpen(true);
    setSignals(prev => ({
      ...prev,
      currentDiagnosticStep: 1
    }));
    if (id === 'academic') {
      trackSignal('pathAcademic');
    } else if (id === 'general') {
      trackSignal('pathGeneral');
    }
  };

  const handleAssessmentCompleted = (score: number) => {
    setSignals(prev => ({
      ...prev,
      assessmentScore: score,
      currentDiagnosticStep: 4
    }));
  };

  // Direct consultation contacts details

  if (currentPage === 'admin') {
    return (
      <AdminDashboard 
        onBack={() => {
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-navy-dark text-slate-100 flex flex-col justify-between selection:bg-champagne-gold selection:text-navy-dark relative">
      
      {/* Premium Sticky Header Navigation bar */}
      <header className={`sticky top-0 z-40 bg-navy-dark/60 backdrop-blur-xl transition-all font-sans text-right ${isMobileMenuOpen ? 'border-b-0' : 'border-b border-champagne-gold/20'}`}>
        <div className="container mx-auto px-4 py-3 max-w-6xl flex items-center justify-between">
          
          {/* Right Core Logo with Elegant branding */}
          <button 
            type="button"
            onClick={() => {
              setCurrentPage('home');
              setIsMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-1 text-right focus:outline-none cursor-pointer group"
          >
            <Logo className="w-11 md:w-14 h-10 md:h-12 -my-2 group-hover:scale-105 transition-transform duration-250" />
            <div className="text-right flex flex-col justify-center">
              <div className="font-black text-xs md:text-sm text-white tracking-wider group-hover:text-champagne-gold transition-colors leading-tight">آکادمی آیلتس عرفان دهقان</div>
              <div className="text-[7.5px] md:text-[9px] text-champagne-gold uppercase tracking-widest font-mono font-semibold mt-0.5 leading-none">ERFAN DEHGHAN IELTS ACADEMY</div>
            </div>
          </button>

          {/* Center navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-gray-300">
            <button id="desktop-nav-paths" onClick={() => handleNavClick('path-selector-section')} className="hover:text-champagne-gold transition-colors cursor-pointer">مسیر‌های آیلتس</button>
            <button id="desktop-nav-works" onClick={() => handleNavClick('works-section')} className="hover:text-champagne-gold transition-colors cursor-pointer">فرایند آموزش</button>
            <button id="desktop-nav-stories" onClick={() => { setCurrentPage('success-stories'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`hover:text-champagne-gold transition-colors cursor-pointer ${currentPage === 'success-stories' ? 'text-champagne-gold' : ''}`}>کارنامه‌های دانشجویان</button>
            <button id="desktop-nav-articles" onClick={() => { setCurrentPage('articles'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={`hover:text-champagne-gold transition-colors cursor-pointer ${currentPage === 'articles' ? 'text-champagne-gold' : ''}`}>مقالات آموزشی</button>
            <button id="desktop-nav-programs" onClick={() => handleNavClick('programs-section')} className="hover:text-champagne-gold transition-colors cursor-pointer">دوره‌ها و شهریه</button>
            <button id="desktop-nav-faq" onClick={() => handleNavClick('faq-section')} className="hover:text-champagne-gold transition-colors cursor-pointer font-bold">سوالات شما</button>
          </nav>

          {/* Left direct contact details - Hidden on mobile to keep header clean */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="tel:02191090348" 
              className="text-xs text-slate-300 font-mono hover:text-champagne-gold transition-colors font-bold"
            >
              02191090348
            </a>
            <button
              onClick={() => {
                trackSignal('heroCta');
                setSelectedPathContext(currentPage === 'home' || currentPage === 'how-it-works' || currentPage === 'success-stories' ? null : (currentPage as 'academic' | 'general'));
                setIsAssessmentOpen(true);
              }}
              className="bg-transparent border border-champagne-gold text-champagne-gold hover:bg-champagne-gold hover:text-navy-dark text-[11px] font-bold px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer"
            >
              {currentPage === 'academic' ? 'ارزیابی آکادمیک' : currentPage === 'general' ? 'ارزیابی جنرال' : 'ارزیابی دیجیتال'}
            </button>
          </div>

          {/* Hamburger Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-champagne-gold hover:text-champagne-light focus:outline-none transition-colors cursor-pointer rounded-lg border border-champagne-gold/20"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 animate-none" />
            ) : (
              <Menu className="w-5 h-5 animate-none" />
            )}
          </button>

        </div>

        {/* Dynamic Mobile Dropdown, completely styled matching header with same bg, blur and sliding the gold border down */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden md:hidden bg-transparent border-b border-champagne-gold/20"
            >
              <nav className="p-5 flex flex-col gap-4 text-xs font-bold text-gray-300">
                <button 
                  id="mobile-nav-paths" 
                  onClick={() => handleNavClick('path-selector-section')} 
                  className="hover:text-champagne-gold text-right transition-colors cursor-pointer py-2 border-b border-white/5"
                >
                  مسیرهای مربیگری
                </button>
                <button 
                  id="mobile-nav-works" 
                  onClick={() => handleNavClick('works-section')} 
                  className="hover:text-champagne-gold text-right transition-colors cursor-pointer py-2 border-b border-white/5"
                >
                  فرایند آموزش
                </button>
                <button 
                  id="mobile-nav-stories" 
                  onClick={() => { setCurrentPage('success-stories'); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMobileMenuOpen(false); }} 
                  className={`hover:text-champagne-gold text-right transition-colors cursor-pointer py-2 border-b border-white/5 ${currentPage === 'success-stories' ? 'text-champagne-gold' : ''}`}
                >
                  کارنامه‌های دانشجویان
                </button>
                <button 
                  id="mobile-nav-articles" 
                  onClick={() => { setCurrentPage('articles'); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMobileMenuOpen(false); }} 
                  className={`hover:text-champagne-gold text-right transition-colors cursor-pointer py-2 border-b border-white/5 ${currentPage === 'articles' ? 'text-champagne-gold' : ''}`}
                >
                  مقالات آموزشی
                </button>
                <button 
                  id="mobile-nav-programs" 
                  onClick={() => handleNavClick('programs-section')} 
                  className="hover:text-champagne-gold text-right transition-colors cursor-pointer py-2 border-b border-white/5"
                >
                  برنامه‌ها و شهریه
                </button>
                <button 
                  id="mobile-nav-faq" 
                  onClick={() => handleNavClick('faq-section')} 
                  className="hover:text-champagne-gold text-right transition-colors cursor-pointer py-2"
                >
                  سوالات داوطلبان
                </button>

                {/* Direct info in mobile web menu */}
                <div className="border-t border-champagne-gold/20 pt-4 flex flex-col gap-3">
                  <div className="flex justify-between items-center bg-navy-card/50 p-3 rounded-lg border border-champagne-gold/10">
                    <span className="text-[10px] text-gray-400">تماس مستقیم:</span>
                    <a 
                      href="tel:02191090348" 
                      className="text-xs text-champagne-light font-mono font-bold hover:text-champagne-gold transition-colors"
                    >
                      09120380456
                    </a>
                  </div>
                  <button
                    onClick={() => {
                      trackSignal('heroCta');
                      setSelectedPathContext(currentPage === 'home' || currentPage === 'how-it-works' || currentPage === 'success-stories' ? null : (currentPage as 'academic' | 'general'));
                      setIsAssessmentOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-center bg-transparent border border-champagne-gold/50 text-champagne-gold hover:bg-champagne-gold hover:text-navy-dark text-[11px] font-bold py-2.5 rounded-lg transition-all duration-300 cursor-pointer"
                  >
                    {currentPage === 'academic' ? 'ارزیابی آکادمیک' : currentPage === 'general' ? 'ارزیابی جنرال' : 'ارزیابی دیجیتال'}
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main page content layout elements */}
      <main className="flex-grow overflow-x-clip">
        {currentPage === 'home' ? (
          <>
            {/* Section 1: Hero */}
            <Hero 
              onStartAssessment={() => setIsAssessmentOpen(true)}
              onScrollToPaths={() => scrollToIdHelper('path-selector-section')}
              onTrack={trackSignal}
            />

            {/* Section 2: Path Selector Cards */}
            <div id="path-selector-section">
              <PathSelector 
                onSelectPath={handleStartPathAssessment} 
                onTrack={trackSignal}
              />
            </div>

            {/* Section 3: Problem Recognition - user feelings */}
            <ProblemRecognition 
              onStartAssessment={() => setIsAssessmentOpen(true)}
              onTrack={trackSignal}
            />

            {/* Section 4: How It Works Snapshoot */}
            <div id="works-section">
              <HowItWorks 
                onStartAssessment={() => setIsAssessmentOpen(true)}
                onTrack={trackSignal}
              />
            </div>

            {/* Section 5: Real Social Proof & verified data */}
            <div id="results-section">
              <SocialProof 
                onStartAssessment={() => setIsAssessmentOpen(true)}
                onTrack={trackSignal}
                onGoToSuccessStories={() => {
                  setCurrentPage('success-stories');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>

            {/* Section 6: Programs specification & fee calculator */}
            <div id="programs-section">
              <ProgramsOverview 
                onStartAssessment={() => setIsAssessmentOpen(true)}
                onTrack={trackSignal}
              />
            </div>

            {/* Section 7: FAQ with instant categories search bar */}
            <div id="faq-section">
              <FaqSection 
                onTrack={trackSignal}
              />
            </div>

            {/* Section 8: Final CTA with Direct Call Invitation */}
            <DirectCallCTA 
              onStartAssessment={() => setIsAssessmentOpen(true)} 
              onTrack={trackSignal} 
            />
          </>
        ) : currentPage === 'academic' ? (
          <AcademicPage 
            onBack={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartAssessment={() => {
              setSelectedPathContext('academic');
              setIsAssessmentOpen(true);
            }}
            onBookConsult={() => {
              setCurrentPage('home');
              setTimeout(() => {
                scrollToIdHelper('booking-widget-panel');
              }, 120);
            }}
          />
        ) : currentPage === 'general' ? (
          <GeneralPage 
            onBack={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartAssessment={() => {
              setSelectedPathContext('general');
              setIsAssessmentOpen(true);
            }}
            onBookConsult={() => {
              setCurrentPage('home');
              setTimeout(() => {
                scrollToIdHelper('booking-widget-panel');
              }, 120);
            }}
          />
        ) : currentPage === 'how-it-works' ? (
          <HowItWorksPage 
            onBack={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartAssessment={() => {
              setSelectedPathContext(null);
              setIsAssessmentOpen(true);
            }}
            onBookConsult={() => {
              setCurrentPage('home');
              setTimeout(() => {
                scrollToIdHelper('booking-widget-panel');
              }, 120);
            }}
          />
        ) : currentPage === 'articles' ? (
          <ArticlesPage 
            onBackToHome={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAssessment={() => {
              setSelectedPathContext(null);
              setIsAssessmentOpen(true);
            }}
            onOpenBooking={() => {
              setCurrentPage('home');
              setTimeout(() => {
                scrollToIdHelper('booking-widget-panel');
              }, 120);
            }}
          />
        ) : (
          <SuccessStoriesPage 
            onBack={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartAssessment={() => {
              setSelectedPathContext(null);
              setIsAssessmentOpen(true);
            }}
            onBookConsult={() => {
              setCurrentPage('home');
              setTimeout(() => {
                scrollToIdHelper('booking-widget-panel');
              }, 120);
            }}
          />
        )}
      </main>

      {/* Luxury Footer bar with certified credentials */}
      <footer className="bg-navy-dark border-t border-white/5 py-12 md:py-16 text-right font-sans">
        <div className="container mx-auto px-4 max-w-6xl">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/5">
            {/* Logo and Brand column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <Logo className="w-12 h-10 shrink-0" />
                <div>
                  <h4 className="font-black text-sm text-white">آکادمی آیلتس عرفان دهقان</h4>
                  <p className="text-[10px] text-champagne-gold font-bold">IELTS Special Training Center</p>
                </div>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed max-w-sm text-justify">
رسالت ما، همراهی استعدادها و متخصصان برای عبور از مرزهای جغرافیایی است؛ تا زبان، هرگز سدی در مسیر جایگاه بین‌المللی شما نباشد. با سیستمی نتیجه‌گرا، حذف کامل حاشیه‌ها و پشتیبانی مستمر روانی و آموزشی، کوتاه‌ترین و مطمئن‌ترین مسیر را برای کسب نمره هدفتان خلق کرده‌ایم. آینده خود را معطل نکنید؛ ما قدم‌به‌قدم تا روز آزمون همراه شما هستیم.              </p>
            </div>

            {/* Quick links selection column */}
            <div className="md:col-span-3 space-y-4">
              <h5 className="font-bold text-xs text-white border-r-2 border-champagne-gold pr-2">صفحات آکادمی</h5>
              <div className="flex flex-col gap-2.5 text-[11px] text-gray-400 font-bold">
                <button onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-champagne-gold transition-colors text-right cursor-pointer">صفحه اصلی</button>
                <button onClick={() => {
                  if (currentPage !== 'home') {
                    setCurrentPage('home');
                    setTimeout(() => scrollToIdHelper('works-section'), 120);
                  } else {
                    scrollToIdHelper('works-section');
                  }
                }} className="hover:text-champagne-gold transition-colors text-right cursor-pointer">فرایند آموزش</button>
                <button onClick={() => { setCurrentPage('success-stories'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-champagne-gold transition-colors text-right cursor-pointer">کارنامه‌های دانشجویان</button>
                <button onClick={() => { setIsAssessmentOpen(true); }} className="hover:text-champagne-gold transition-colors text-right cursor-pointer">شروع ارزیابی آنلاین</button>
              </div>
            </div>

            {/* Contact channels, social handles and address column */}
            <div className="md:col-span-4 space-y-4">
              <h5 className="font-bold text-xs text-white border-r-2 border-champagne-gold pr-2">راه‌های ارتباطی</h5>
              <div className="space-y-3 text-[11px] text-gray-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" />
                  <span className="leading-relaxed">دفتر مرکزی: تهران, تهرانپارس, غنات‌ کوثر, خیابان عوره‌ای, پلاک 1</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-champagne-gold shrink-0" />
                  <span dir="ltr"> 021-91090348</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-champagne-gold shrink-0" />
                  <span className="font-mono">info@erfandehqan.com</span>
                </div>
                
                {/* Social links handles */}
                <div className="flex items-center gap-3 pt-2">
                  <a 
                    href="https://t.me/erfandehghan_ielts" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-1 px-2.5 inline-flex items-center gap-1.5 rounded-lg bg-navy-light text-slate-300 hover:text-white border border-white/5 hover:border-champagne-gold/40 transition-all font-bold text-[10px]"
                  >
                    <Send className="w-3.5 h-3.5 text-sky-400" />
                    <span>تلگرام</span>
                  </a>
                  <a 
                    href="https://instagram.com/erfandehghan_ielts" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-1 px-2.5 inline-flex items-center gap-1.5 rounded-lg bg-navy-light text-slate-300 hover:text-white border border-white/5 hover:border-champagne-gold/40 transition-all font-bold text-[10px]"
                  >
                    <Instagram className="w-3.5 h-3.5 text-pink-400" />
                    <span>اینستاگرام</span>
                  </a>
                  <a 
                    href="https://ble.ir/erfandehghan_ielts" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-1 px-2.5 inline-flex items-center gap-1.5 rounded-lg bg-navy-light text-slate-300 hover:text-white border border-white/5 hover:border-champagne-gold/40 transition-all font-bold text-[10px]"
                  >
                    <img 
                      src="/logo-Bale-app-download-png-vector-Toranjlogo (1).png" 
                      alt="بله" 
                      className="w-3.5 h-3.5 object-contain brightness-110" 
                      referrerPolicy="no-referrer"
                    />
                    <span>بله</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright and small text rules */}
          <div className="flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500 pt-8">
            <p className="order-2 md:order-1 mt-4 md:mt-0 font-mono">
              &copy; {new Date().getFullYear()} Erfan Dehqan IELTS Academy. All rights reserved. Created in Cloud Run.
            </p>
            
            <div className="flex items-center gap-6 order-1 md:order-2 font-bold">
              <span className="hover:text-champagne-gold transition-colors cursor-pointer">حریم خصوصی</span>
              <span className="hover:text-champagne-gold transition-colors cursor-pointer">شرایط قوانین</span>
              <span className="hover:text-champagne-gold transition-colors cursor-pointer">کارگاه‌ها</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Assessment Dialog Modal Backdrop */}
      {isAssessmentOpen && (
        <div id="assessment-modal-container" className="fixed inset-0 z-50 overflow-y-auto bg-navy-dark/95 backdrop-blur-sm" style={{ direction: 'rtl' }}>
          {/* Scrollable inner wrapper to avoid flex scroll truncation */}
          <div className="min-h-full flex items-center justify-center p-3 sm:p-6 relative">
            {/* Click interceptor background close */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setIsAssessmentOpen(false)} />
            
            <div className="w-full max-w-2xl my-4 relative z-10">
              <AssessmentForm 
                onClose={() => setIsAssessmentOpen(false)}
                onTrack={trackSignal}
                onComplete={handleAssessmentCompleted}
                initialType={selectedPathContext}
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating Experience HUD tracking behavioral metrics */}
      {/* <AnalyticsHUD signals={signals} /> */}

    </div>
  );
}
