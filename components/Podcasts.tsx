import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import podcast from "../public/Images/podcast/podcast.png";
import { getPodcastWidget } from "@/utils/api/common";

const GAP = 120;

const Podcasts = () => {
  const [podcastItems, setPodcastItems] = useState([]);
  useEffect(() => {
    const fetchPodcasts = async () => {
      const res = await getPodcastWidget();

      if (res?.data) {
        // map API to your UI structure
        const formatted = res.data.map((item, index) => ({
          id: item.id || index,
          image: item.thumbnail || item.image,
          title: item.title,
          url: item.link,
        }));

        setPodcastItems([...formatted].reverse());
      }
    };

    fetchPodcasts();
  }, []);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const outerRef = useRef(null);
  const isScrollingRef = useRef(false);

  // Detect mobile viewport
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024); // lg breakpoint
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isMobile || !outerRef.current || ticking) return;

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
            Math.floor(progress * podcastItems.length),
            podcastItems.length - 1,
          );

          setCurrentSlide(index);
        }

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
  passive: true,
});
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile, podcastItems.length]);

  const isManualNav = useRef(false);

  const goToSlide = (index) => {
    // On mobile, just update the slide directly
    if (isMobile) {
      setCurrentSlide(index);
      return;
    }

    // On desktop, use scroll-based navigation
    if (!outerRef.current) return;
    isManualNav.current = true;

    const totalHeight = outerRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const scrollTarget =
      (index / (podcastItems.length - 1)) * (totalHeight - viewportHeight);

    window.scrollTo({
      top: outerRef.current.offsetTop + scrollTarget,
      behavior: "smooth",
    });

    setTimeout(() => {
      isManualNav.current = false;
    }, 800);
  };

  const prevIndex = currentSlide === 0 ? 0 : currentSlide - 1;
  const nextIndex =
    currentSlide === podcastItems.length - 1 ? currentSlide : currentSlide + 1;

  return (
    <section
      id="podcasts"
      ref={outerRef}
      className={`relative ${isMobile ? "h-auto" : "h-[400vh]"}`}
    >
      <div
        className={`${
          isMobile ? "relative" : "sticky top-0"
        } h-[65vh] md:h-screen w-full flex flex-col items-center justify-center overflow-hidden py-4 px-4 sm:px-10 lg:px-32`}
      >
        {/* Banner Header */}
        <div className="mb-6 md:mb-10 w-full text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold text-white">
            <span className="bg-[#FD6C1D] relative inline-block px-4 py-2">
              Featured Podcasts
              <Image
                className="absolute -top-6 -right-6 w-10 h-10 md:w-14 md:h-14"
                src={podcast}
                alt="podcast"
              />
            </span>
          </h1>
        </div>

        {/* Laptop Frame & Slider */}
        <div className="relative z-10 w-full max-w-[850px]">
          <div className="relative w-full aspect-[17/10]">
            <Image
              src="/Images/laptop.png"
              alt="Laptop"
              fill
              className="object-contain"
            />

            <div className="absolute top-[6.5%] left-[11.5%] w-[77%] h-[80%] overflow-visible">
              <div className="relative w-full h-full flex items-center justify-center">
                {podcastItems.length > 0 &&
                  podcastItems.map((item, index) => {
                    const offset = index - currentSlide;

                    return (
                      <div
                        key={item.id}
                        className="absolute transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                        style={{
                          transform: `
      translateX(calc(${offset * 70}% + ${offset * GAP}px))
      scale(${offset === 0 ? 1 : 0.6})
    `,
                          opacity:
                            Math.abs(offset) > 1 ? 0 : offset === 0 ? 1 : 0.5,
                          zIndex: 20 - Math.abs(offset),
                          width: "100%",
                          height: "100%",
                          pointerEvents: offset === 0 ? "auto" : "none", // ✅ ADD THIS
                        }}
                      >
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full h-full"
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-contain rounded-md"
                            loading="lazy"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </a>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
        {/* Navigation Controls */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 z-20">
          {/* The Pill Indicator - ALWAYS VISIBLE */}
          <div className="flex items-center gap-2 sm:gap-3 bg-[#FD6C1DAD] backdrop-blur-md px-5 py-3 sm:py-4 rounded-full shadow-lg">
            {podcastItems.map((_, i) => (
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

          {/* Arrow Buttons - VISIBLE ON MOBILE/TABLET, HIDDEN ON DESKTOP */}
          <div className="flex gap-4 lg:hidden">
            <button
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all shadow-md ${
                currentSlide > 0
                  ? "bg-white text-[#FD6C1D] active:scale-95"
                  : "bg-white/20 text-gray-400 cursor-not-allowed"
              }`}
              onClick={() => currentSlide > 0 && goToSlide(currentSlide - 1)}
              disabled={currentSlide === 0}
            >
              <svg
                width="24"
                height="24"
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
                currentSlide < podcastItems.length - 1
                  ? "bg-[#FD6C1D] text-white active:scale-95"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              onClick={() =>
                currentSlide < podcastItems.length - 1 &&
                goToSlide(currentSlide + 1)
              }
              disabled={currentSlide === podcastItems.length - 1}
            >
              <svg
                width="24"
                height="24"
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
    </section>
  );
};

export default Podcasts;
