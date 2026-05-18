import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import icon1 from "@/public/Images/healthbabies/healthybabies.png";
import { getSuccessfulCasesWidget } from "@/utils/api/common";

const HealthyBabies = () => {
  const [healthyBabiesItems, setHealthyBabiesItems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getSuccessfulCasesWidget();

      if (res?.data) {
        const formatted = res.data.map((item, index) => ({
          id: index + 1,
          image: item.image,
          title: item.title,
        }));

        setHealthyBabiesItems(formatted);
      }
    };

    fetchData();
  }, []);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideWidth, setSlideWidth] = useState(80);
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isExtraSmall, setIsExtraSmall] = useState(false); // Track ≤ 440px screens
  const outerRef = useRef<HTMLElement | null>(null);
  const isScrollingRef = useRef(false); // Prevent scroll interference
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const lastScrollY = useRef(0);

  // Calculate slide width based on viewport
  const getLayoutSettings = () => {
    if (typeof window === "undefined")
      return { width: 80, mobile: false, extraSmall: false };
    const width = window.innerWidth;
    if (width <= 440) return { width: 100, mobile: true, extraSmall: true };
    if (width < 640) return { width: 100, mobile: true, extraSmall: false };
    if (width < 768) return { width: 90, mobile: true, extraSmall: false };
    if (width < 1024) return { width: 85, mobile: false, extraSmall: false };
    return { width: 75, mobile: false, extraSmall: false };
  };

  // Handle client-side mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const settings = getLayoutSettings();
      setSlideWidth(settings.width);
      setIsMobile(settings.mobile);
      setIsExtraSmall(settings.extraSmall);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (
        !outerRef.current ||
        isMobile ||
        isManualNav.current || // ✅ THIS LINE FIXES YOUR ISSUE
        ticking
      )
        return;

      ticking = true;

      requestAnimationFrame(() => {
        const rect = outerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const scrolled = -rect.top;
        const totalScrollableDistance = rect.height - viewportHeight;

        if (totalScrollableDistance > 0) {
          const progress = Math.max(
            0,
            Math.min(1, scrolled / totalScrollableDistance),
          );

          const index = Math.min(
            Math.floor(progress * healthyBabiesItems.length),
            healthyBabiesItems.length - 1,
          );

          setCurrentSlide(index);
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile, healthyBabiesItems.length]);

  const isManualNav = useRef(false);

  const goToSlide = (index) => {
    if (isMobile) {
      setCurrentSlide(index);
      return;
    }

    if (!outerRef.current) return;

    isManualNav.current = true; // ✅ lock scroll

    const totalHeight = outerRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const totalSlides = Math.max(healthyBabiesItems.length - 1, 1);
    const scrollTarget = (index / totalSlides) * (totalHeight - viewportHeight);

    window.scrollTo({
      top: outerRef.current.offsetTop + scrollTarget,
      behavior: "smooth",
    });

    setTimeout(() => {
      isManualNav.current = false; // ✅ unlock
    }, 800);
  };
  const handlePrev = () => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
  };

  const handleNext = () => {
    if (currentSlide < healthyBabiesItems.length - 1) {
      goToSlide(currentSlide + 1);
    }
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isMobile) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isMobile) return;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!isMobile) return;
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0 && currentSlide < healthyBabiesItems.length - 1) {
        setCurrentSlide((prev) => prev + 1); // Swipe left = next
      } else if (swipeDistance < 0 && currentSlide > 0) {
        setCurrentSlide((prev) => prev - 1); // Swipe right = prev
      }
    }
  };

  return (
    <section
      ref={outerRef}
      className={`relative ${isMobile ? "h-auto overflow-hidden" : "h-[400vh]"}`}
    >
      <div
      id="featured"
        className={`${isMobile ? "relative h-auto" : "sticky top-0 min-h-screen"}
  w-full flex flex-col justify-center ...`}
      >
        {/* <div className={`${isExtraSmall ? 'w-full' : 'max-w-7xl mx-auto w-full'}`}> */}
        {/* Header Section */}
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 mb-2">
          <div
            className={`flex flex-col items-start mb-6 md:mb-8 lg:mb-10 shrink-0 transition-opacity duration-500 opacity-100
            }`}
          >
            <h2 className="relative text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold flex flex-wrap items-center gap-2 mb-3 md:mb-4">
              <span className="relative inline-block">
                <Image
                  src={icon1}
                  alt="Baby Icon"
                  width={60}
                  height={60}
                  className="absolute -left-0 -top-3 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain z-10"
                />
                <span className="text-[#333] ml-6 sm:ml-8">Happy and</span>
              </span>
              <span className="text-[#00AF87]">Healthy Babies</span>
            </h2>

            <div className="bg-[#00AF8740] px-4 sm:px-5 py-2 rounded-[50px] shadow-sm">
              <span className="text-[#333333] text-xs sm:text-sm font-semibold uppercase tracking-wide">
                20,000+ babies delivered
              </span>
            </div>
          </div>
        </div>

        {/* Slider Track */}

        <div className="w-full opacity-100">
          <div
            className="relative w-full overflow-hidden flex items-center mb-6 md:mb-8"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
          >
            <div
              className="flex transition-transform duration-700 ease-out will-change-transform ml-0 sm:ml-8"
              style={{
                transform: `translateX(-${currentSlide * slideWidth}%)`,
              }}
            >
              {healthyBabiesItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => goToSlide(index)}
                  className="flex-shrink-0 px-2 transition-all duration-700 cursor-pointer"
                  style={{
                    width: `${slideWidth}%`,
                    opacity: currentSlide === index ? 1 : 0.4,
                    transform: `scale(${currentSlide === index ? 1 : 0.92})`,
                  }}
                >
                  <div
                    className={`w-full ${
                      isExtraSmall
                        ? "rounded-none"
                        : "rounded-2xl md:rounded-3xl shadow-lg border border-gray-200"
                    } overflow-hidden`}
                    style={{
                      height: "auto",
                      width: "100%",
                      opacity: currentSlide === index ? 1 : 0.5,
                      transition: "opacity 0.4s ease",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={`Healthy Baby ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h1
                    className={`font-sf-pro-display font-medium text-sm md:text-3xl py-0.5 ${
                      isExtraSmall ? "px-4" : ""
                    }`}
                  >
                    {item.title}
                  </h1>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation & Indicators */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 shrink-0 ${isMobile ? "pb-6" : "pb-25"} ${
            isExtraSmall ? "px-4" : ""
          }`}
        >
          {/* The Pill Indicator (Scroll Progress Bar) - ALWAYS VISIBLE */}
          <div className="flex items-center gap-2 sm:gap-3 bg-[#00AF87B8] backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-4 rounded-full shadow-lg z-20">
            {healthyBabiesItems.map((_, i) => (
              <button
                key={i}
                className={`transition-all duration-300 h-1.5 rounded-full ${
                  currentSlide === i
                    ? "w-8 sm:w-10 bg-white"
                    : "w-1.5 sm:w-2 bg-white/40"
                }`}
                onClick={() => goToSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow Buttons - HIDDEN ON LARGE SCREENS (lg:hidden), VISIBLE ON MOBILE/TABLET */}
          <div className="flex gap-3 lg:hidden z-20">
            <button
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all border ${
                currentSlide > 0
                  ? "bg-white border-[#00AF87]/20 text-[#00AF87] shadow-md active:scale-95"
                  : "bg-gray-100 border-transparent text-gray-300 cursor-not-allowed"
              }`}
              onClick={handlePrev}
              disabled={currentSlide === 0}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>

            <button
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all shadow-md ${
                currentSlide < healthyBabiesItems.length - 1
                  ? "bg-[#00AF87] text-white active:scale-95"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              onClick={handleNext}
              disabled={currentSlide === healthyBabiesItems.length - 1}
            >
              <svg
                width="22"
                height="22"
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
      {/* </div> */}
    </section>
  );
};

export default HealthyBabies;
