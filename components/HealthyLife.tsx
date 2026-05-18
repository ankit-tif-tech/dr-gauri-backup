import React, { useState, useEffect, useRef } from "react";
import { getAngelSliderWidget } from "@/utils/api/common";
import Link from "next/link";

const HealthyLife = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideWidth, setSlideWidth] = useState(80);
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const [healthyLifeItems, setHealthyLifeItems] = useState([]);
  const outerRef = useRef(null);
  const sliderRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Calculate slide width based on viewport
  const getSlideWidth = () => {
    if (typeof window === "undefined") return 80;
    const width = window.innerWidth;
    if (width < 640) return 100; // mobile - show one full card
    if (width < 768) return 90; // sm
    if (width < 1024) return 85; // md
    return 80; // lg+
  };

  // Check if screen is large (desktop)
  const checkScreenSize = () => {
    if (typeof window === "undefined") return true;
    return window.innerWidth >= 1024; // lg breakpoint
  };

  useEffect(() => {
    const handleResize = () => {
      setSlideWidth(getSlideWidth());
      setIsLargeScreen(checkScreenSize());
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll effect for large screens only
  useEffect(() => {
    if (!isLargeScreen) return;

    const handleScroll = () => {
      if (!outerRef.current) return;
      const sectionTop = outerRef.current.offsetTop;
      const sectionHeight = outerRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      const scrollY = window.scrollY;

      const scrolled = scrollY - sectionTop;
      const totalScrollableDistance = sectionHeight - viewportHeight;

      if (totalScrollableDistance <= 0) return;

      const progress = Math.max(
        0,
        Math.min(1, scrolled / totalScrollableDistance),
      );
      const index = Math.min(
        Math.floor(progress * (healthyLifeItems.length || 1)),
        healthyLifeItems.length - 1,
      );

      setCurrentSlide(index);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLargeScreen, healthyLifeItems.length]);

  // Touch handlers for swipe on mobile/tablet
  const handleTouchStart = (e) => {
    if (isLargeScreen) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (isLargeScreen) return;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (isLargeScreen) return;

    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0 && currentSlide < healthyLifeItems.length - 1) {
        // Swipe left - next slide
        setCurrentSlide((prev) => prev + 1);
      } else if (swipeDistance < 0 && currentSlide > 0) {
        // Swipe right - previous slide
        setCurrentSlide((prev) => prev - 1);
      }
    }
  };

  const goToSlide = (index) => {
    if (isLargeScreen && outerRef.current) {
      // Scroll navigation for large screens
      const totalHeight = outerRef.current.scrollHeight;
      const viewportHeight = window.innerHeight;
      const scrollTarget =
        (index / healthyLifeItems.length) * (totalHeight - viewportHeight);

      window.scrollTo({
        top: outerRef.current.offsetTop + scrollTarget,
        behavior: "smooth",
      });
    } else {
      // Direct slide navigation for mobile/tablet
      setCurrentSlide(index);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      const res = await getAngelSliderWidget();

      if (res?.data?.cards) {
        const formatted = res.data.cards.map((item, index) => ({
          id: index + 1,
          image: item.image,
          title: item.title,
        }));

       setHealthyLifeItems(formatted.slice(0, 5));
      }
    };

    fetchData();
  }, []);
  if (!healthyLifeItems.length) return null;

  return (
    <section
      ref={outerRef}
      className={`relative ${isLargeScreen ? "h-[400vh]" : "h-auto "}`}
    >
      <div
        className={`${
          isLargeScreen ? "sticky top-0" : "relative"
        } h-[60vh] md:h-screen w-full flex flex-col justify-center overflow-hidden py-6 sm:py-8 md:py-10 px-0  sm:px-6 md:px-10 lg:px-18 `}
      >
        {/* Alignment Wrapper */}
        <div className="max-w-7xl mx-auto w-full">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row w-full md:items-end justify-between gap-4 mb-8">
            <div className="flex flex-col items-start shrink-0">
              <h2 className="pl-2 sm:pl-0 text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-medium text-[#333] leading-tight">
                <span className="text-[#E93C50] font-bold">
                  Angels She Brought
                </span>{" "}
                Into the World
              </h2>
            </div>

            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 relative text-lg md:text-xl transition-colors duration-300 hover:text-blue-600"
            >
              See More
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Slider Track */}
          <div
            ref={sliderRef}
            className="relative w-full overflow-visible flex items-center mb-6 md:mb-8"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-out will-change-transform relative"
              style={{
                transform: `translateX(-${currentSlide * slideWidth}%)`,
              }}
            >
              {healthyLifeItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => isLargeScreen && goToSlide(index)}
                  className="flex-shrink-0 pr-4 transition-all duration-700"
                  style={{ width: `${slideWidth}%` }}
                >
                  <div
                    className="relative w-full 
             bg-gradient-to-br from-gray-100 to-gray-200
             rounded-none md:rounded-3xl 
             shadow-2xl border border-gray-200 
             overflow-hidden 
             aspect-[1111/625]"
                  >
                    {/* IMAGE */}
                    <img
                      src={item.image}
                      alt={`slide-${index}`}
                      className="w-full h-full object-cover"
                      loading={index === 0 ? "eager" : "lazy"}
                    />

                    {/* GRADIENT OVERLAY */}
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_60%,rgba(0,0,0,0.6)_80%,rgba(0,0,0,0.9)_100%)] z-10" />

                    {/* TEXT */}
                    <div className="absolute bottom-0 left-0 w-full z-20 p-4 sm:p-6">
                      <h1 className="text-white text-lg sm:text-xl md:text-2xl font-semibold leading-snug">
                        {item.title}
                      </h1>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation & Indicators */}
          {/* Navigation & Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 shrink-0">
            {/* Dot Indicators - Visible on all screens for reference */}
            <div className="flex items-center gap-2 sm:gap-3 bg-[#E93C50B8] backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-4 rounded-full shadow-lg">
              {healthyLifeItems.map((_, i) => (
                <button
                  key={i}
                  className={`transition-all duration-300 h-1.5 sm:h-2 rounded-full ${
                    currentSlide === i
                      ? "w-8 sm:w-10 bg-white"
                      : "w-1.5 sm:w-2 bg-white/40"
                  }`}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrow Buttons - Hidden on LG and above (lg:hidden) */}
            <div className="flex gap-2 sm:gap-3 lg:hidden">
              <button
                className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full transition-all shadow-md text-xl ${
                  currentSlide > 0
                    ? "bg-[#E93C50] text-white"
                    : "bg-[#E93C504D] text-white/50 cursor-not-allowed"
                }`}
                onClick={() => currentSlide > 0 && goToSlide(currentSlide - 1)}
                disabled={currentSlide === 0}
                aria-label="Previous slide"
              >
                ‹
              </button>
              <button
                className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full transition-all shadow-md text-xl ${
                  currentSlide === healthyLifeItems.length - 1
                    ? "bg-[#E93C504D] text-white/50 cursor-not-allowed"
                    : "bg-[#E93C50] text-white"
                }`}
                onClick={() =>
                  currentSlide < healthyLifeItems.length - 1 &&
                  goToSlide(currentSlide + 1)
                }
                disabled={currentSlide === healthyLifeItems.length - 1}
                aria-label="Next slide"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthyLife;
