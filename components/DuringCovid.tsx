import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const tabs = ['labs', 'awareness', 'homeivf'];

const contentData = {
  labs: {
    image: '/Images/Image (1).png',
    title: 'Labs',
    description:
      "Dr. Gauri Agarwal established India's first round-the-clock COVID-19 test-on-arrival lab at IGI Airport and scaled Genestrings Diagnostics across various airports, strengthening India's pandemic response infrastructure.",
    iconImage: '/Images/Icon Container1.png',
    activeIconImage: '/Images/IconContainer.png',
  },
  awareness: {
    image: '/Images/Image (2).png',
    title: 'Awareness',
    description:
      'During the COVID-19 pandemic, Dr. Gauri Agarwal provided expert media commentary on testing challenges and workforce gaps while leading high-volume diagnostic labs that supported government testing initiatives and public awareness efforts.',
    iconImage: '/Images/Icon Container (1).png',
    activeIconImage: '/Images/Icon Container (1)1.png',
  },
  homeivf: {
    image: '/Images/Main Image.png',
    title: 'HomeIVF',
    description:
      'Recognising the need for safer care during COVID-19, Dr. Gauri Agarwal pioneered HomeIVF, a home-based fertility care model that brought consultations, monitoring, and hormone therapy directly to patients.',
    iconImage: '/Images/Icon Container (2).png',
    activeIconImage: '/Images/Icon Container (2)1.png',
  },
};

const DuringCovid = () => {
  const [activeTab, setActiveTab] = useState('labs');
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const outerRef = useRef<HTMLElement | null>(null);
  const isManualScrolling = useRef(false);

  // Swipe refs for mobile
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024); // lg breakpoint
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll logic for Desktop
  useEffect(() => {
    if (!isLargeScreen) return;

    const handleScroll = () => {
      if (!outerRef.current || isManualScrolling.current) return;

      const rect = outerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const totalScrollableDistance = rect.height - viewportHeight;

      if (totalScrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, scrolled / totalScrollableDistance));
      // Split progress into 3 chunks for the 3 tabs
      const index = Math.min(Math.floor(progress * tabs.length), tabs.length - 1);

      if (tabs[index] !== activeTab) {
        setActiveTab(tabs[index]);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLargeScreen, activeTab]);

  const goToTab = (tab: string) => {
    const index = tabs.indexOf(tab);
    if (index === -1) return;

    if (isLargeScreen && outerRef.current) {
      isManualScrolling.current = true;
      const totalHeight = outerRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Perfect mapping: (index / total intervals) * scrollable area
      const scrollTarget =
        outerRef.current.offsetTop + (index / (tabs.length - 1)) * (totalHeight - viewportHeight);

      window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth',
      });

      // Unlock scroll listener after animation
      setTimeout(() => {
        isManualScrolling.current = false;
        setActiveTab(tab);
      }, 800);
    } else {
      setActiveTab(tab);
    }
  };

  // Touch handlers for mobile swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const currentIndex = tabs.indexOf(activeTab);

    if (swipeDistance > 50 && currentIndex < tabs.length - 1) {
      goToTab(tabs[currentIndex + 1]); // Swipe Left
    } else if (swipeDistance < -50 && currentIndex > 0) {
      goToTab(tabs[currentIndex - 1]); // Swipe Right
    }
  };

  const currentContent = contentData[activeTab as keyof typeof contentData];
  const currentIndex = tabs.indexOf(activeTab);

  return (
    <section
      ref={outerRef}
      className={`relative w-full ${isLargeScreen ? 'h-[400vh]' : 'h-auto py-12'}`}
    >
      {/* Sticky Container - Centers content on screen during scroll */}
      <div
        className={`${isLargeScreen ? 'sticky top-0 h-screen' : 'relative'
          } w-full flex flex-col justify-center overflow-hidden px-0 sm:px-6 lg:px-18`}
      >
        <div className="max-w-[1440px] mx-auto w-full">
          {/* Section Title */}
          <h2 className="pl-2 sm:pl-0 text-3xl md:text-5xl lg:text-6xl font-medium text-[#333] mb-12 leading-tight">
            Her Contributions <span className="text-[#FDC00B] font-bold">During Covid</span>
          </h2>

          <div
            className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center "
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Left: Image Stack */}
            <div className="w-full lg:w-[70%] shrink-0">
              <div className="relative overflow-hidden rounded-none sm:rounded-[16px] shadow-2xl 
                h-[350px] sm:h-[450px] lg:h-[600px] bg-gray-100">
                {tabs.map((tab) => (
                  <Image
                    key={tab}
                    src={contentData[tab as keyof typeof contentData].image}
                    alt={tab}
                    fill
                    priority={tab === 'labs'}
                    className={`object-cover transition-all duration-1000 ease-in-out ${activeTab === tab
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-110 pointer-events-none'
                      }`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Interaction Area */}
            <div className="w-full lg:w-[45%] flex flex-col justify-center">
              {/* Icon Tabs (Always Visible) */}
              <div className="flex gap-4 mb-4 justify-center lg:justify-start">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => goToTab(tab)}
                    className={`transition-all duration-300 transform ${activeTab === tab ? 'scale-110' : 'opacity-60 grayscale hover:grayscale-0'
                      }`}
                  >
                    <Image
                      src={
                        activeTab === tab
                          ? contentData[tab as keyof typeof contentData].activeIconImage
                          : contentData[tab as keyof typeof contentData].iconImage
                      }
                      alt={tab}
                      width={80}
                      height={80}
                      className="w-10 h-10 lg:w-14 lg:h-14 object-contain"
                    />
                  </button>
                ))}
              </div>

              {/* Text Content */}
              <div className="text-center lg:text-left">
                <h3 className="text-3xl md:text-[28px] font-bold text-[#333] mb-6 ">
                  {currentContent.title}
                </h3>
                <p className="pl-6 sm:pl-0 text-lg md:text-[18px] leading-relaxed text-[#555] mb-10 text-left">
                  {currentContent.description}
                </p>

                {/* Mobile Navigation Arrows (Hidden on lg+) */}
                <div className="flex gap-4 justify-center lg:hidden">
                  <button
                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-all text-2xl ${currentIndex > 0
                        ? 'bg-[#FDC00B] text-white active:scale-90'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    onClick={() => currentIndex > 0 && goToTab(tabs[currentIndex - 1])}
                    disabled={currentIndex === 0}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M15 18L9 12L15 6" />
                    </svg>
                  </button>
                  <button
                    className={`w-10 h-10 flex items-center justify-center rounded-full transition-all text-2xl  ${currentIndex < tabs.length - 1
                        ? 'bg-[#FDC00B] text-white active:scale-90'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    onClick={() =>
                      currentIndex < tabs.length - 1 && goToTab(tabs[currentIndex + 1])
                    }
                    disabled={currentIndex === tabs.length - 1}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M9 18L15 12L9 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DuringCovid;
