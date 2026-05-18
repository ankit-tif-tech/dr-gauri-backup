import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const SuccessStories = () => {
  const [activeCase, setActiveCase] = useState(1);
  const [isChanging, setIsChanging] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const outerRef = useRef<HTMLElement | null>(null);

  const successCases: Record<number, { text: string; image: string }> = {
    1: {
      text: 'A Thalassemia minor couple, blessed with healthy babies through our genetic testing.',
      image: '/Images/Rectangle 40602.png',
    },
    2: {
      text: 'With our advanced genetic testing, a couple whose first child had a genetic syndrome welcomed their second baby healthy.',
      image: '/Images/Frame 1410138891.png',
    },
    3: {
      text: 'With our genetic testing, a mother with a history of breast cancer was able to conceive a healthy, cancer-free baby.',
      image: '/Images/image 1694810429.png',
    },
    4: {
      text: 'The father had balanced translocation and their first child had developmental delay. With PGT-SR, they welcomed a healthy baby.',
      image: '/Images/2 1.png',
    },
  };

  const totalCases = Object.keys(successCases).length;
  const currentCase = successCases[activeCase] || successCases[1];

  // --- Navigation Logic ---
  const handleNext = () => {
    setActiveCase((prev) => (prev === totalCases ? 1 : prev + 1));
  };

  const handlePrev = () => {
    setActiveCase((prev) => (prev === 1 ? totalCases : prev - 1));
  };

  // --- Swipe Logic ---
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) handleNext(); // Swipe Left
    if (distance < -50) handlePrev(); // Swipe Right
  };

  // --- Desktop Scroll Logic ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 768 || !outerRef.current) return;
      const rect = outerRef.current.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScrollableDistance = rect.height - window.innerHeight;

      if (totalScrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, scrolled / totalScrollableDistance));
      const caseIndex = Math.min(Math.floor(progress * totalCases) + 1, totalCases);

      if (caseIndex !== activeCase) {
        setActiveCase(caseIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCase, totalCases]);

  useEffect(() => {
    setIsChanging(true);
    const timer = setTimeout(() => setIsChanging(false), 50);
    return () => clearTimeout(timer);
  }, [activeCase]);

  return (
    <section ref={outerRef} className="relative h-[400vh] max-md:h-auto bg-white">
      <div className="sticky top-0 z-20 h-screen w-full flex flex-col justify-center overflow-hidden  px-0 sm:px-4 md:px-18 max-md:relative max-md:h-auto ">
        <div id="success-stories" className="success-stories-section">
          <h2 className="pl-2 sm:pl-0 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-10 font-medium text-[#333] leading-tight">
            <strong>Genetic Testing</strong> Made It Happen
          </h2>

          {/* Desktop View */}
          <div className="success-stories-card desktop-card">
            <div className="success-stories-left">
              <div className="cases-list">
                {Object.keys(successCases).map((key) => {
                  const caseNum = parseInt(key);
                  const isActive = activeCase === caseNum;
                  return (
                    <div
                      key={caseNum}
                      className={`case-button-wrapper ${isActive ? 'has-active' : ''}`}
                    >
                      {isActive && <div className="case-button-spacer" />}
                      <button
                        className={`case-button ${isActive ? 'active' : ''}`}
                        onClick={() => setActiveCase(caseNum)}
                      >
                        {isActive ? (
                          <div className={`case-content ${isChanging ? 'changing' : 'fade-in'}`}>
                            <p>{currentCase.text}</p>
                          </div>
                        ) : (
                          <>
                            <div className="case-icon">
                              <span>+</span>
                            </div>
                            <span>Case {caseNum}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="success-stories-right">
              <Image
                src={currentCase.image}
                alt={`Success Story Case ${activeCase}`}
                width={800}
                height={600}
                className="success-story-image"
                priority
              />
            </div>
          </div>

          {/* Mobile View */}
          <div
            className="mobile-slider-container"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div className="mobile-slider-wrapper">
              <div className="mobile-image-container">
                <Image
                  src={currentCase.image}
                  alt={`Case ${activeCase}`}
                  width={600}
                  height={800}
                  className="mobile-slider-image"
                />
                <button className="mobile-nav-arrow prev" onClick={handlePrev}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button className="mobile-nav-arrow next" onClick={handleNext}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
              <div className="mobile-blue-bar"></div>
              <div className="mobile-text-overlay">
                <p>{currentCase.text}</p>
              </div>
            </div>
            <div className="mobile-case-indicators">
              {Object.keys(successCases).map((key) => (
                <button
                  key={key}
                  className={`mobile-indicator ${activeCase === parseInt(key) ? 'active' : ''}`}
                  onClick={() => setActiveCase(parseInt(key))}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
