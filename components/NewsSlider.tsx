import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import image1 from "@/public/Images/news/image.png";
import image2 from "@/public/Images/news/image2.png";
import { getNewsWidget } from "@/utils/api/common";
``;
import Link from "next/link";

const NewsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [newsItems, setNewsItems] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === newsItems.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? newsItems.length - 1 : prev - 1));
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
      if (swipeDistance > 0) {
        nextSlide(); // Swipe left = next
      } else {
        prevSlide(); // Swipe right = prev
      }
    }
  };

  useEffect(() => {
    const fetchNews = async () => {
      const res = await getNewsWidget();

      if (res?.data) {
        const formatted = res.data.map((item, index) => ({
          id: index + 1,
          image: item.image,
          title: item.title,
          link: item.link,
        }));

        setNewsItems(formatted);
      }
    };

    fetchNews();
  }, []);

  if (!newsItems.length) return null;

  return (
    <section id="news" className="bg-white pt-0 pb-4 md:pt-0 md:pb-0">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-18 flex flex-col items-start overflow-hidden">
        {/* Header */}
        <div className="flex w-full items-center justify-between mb-6 md:mb-8 lg:mb-10">
          <h2 className="pl-2 sm:pl-0 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-[#333]">
            In the News
          </h2>
          <Link
            href="/news"
            className="group inline-flex text-xl items-center gap-2 relative transition-colors duration-300 hover:text-blue-600"
          >
            See More
            <span className="transition-transform duration-300 text-xl group-hover:translate-x-1">
              →
            </span>
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </div>

        {/* Carousel Container */}
        <div
          className="relative w-full"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              /* Moves based on item width: 42% on desktop (to show peeking) or 100% on mobile */
              transform: `translateX(-${currentSlide * (isMobile ? 100 : 42)}%)`,
            }}
          >
            {newsItems.map((item, index) => (
              <div
                key={item.id}
                className="min-w-full md:min-w-[49%] pr-4 md:pr-8"
              >
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="w-full rounded-xl  overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="relative w-full aspect-608/388">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-[#333] font-sf-pro-display font-medium text-lg leading-snug line-clamp-2 group-hover:text-[#00AF87] transition-colors">
                      {item.title}
                    </p>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Controls Row */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 w-full">
          {/* Progress Indicators */}
          <div className="flex items-center gap-2 bg-[#333333] px-5 py-3 rounded-full">
            {newsItems.map((_, i) => {
              const maxVisible = 5; // number of visible dots
              const start = Math.max(
                0,
                currentSlide - Math.floor(maxVisible / 2),
              );
              const end = Math.min(newsItems.length, start + maxVisible);

              if (i < start || i >= end) return null;

              return (
                <button
                  key={i}
                  className={`transition-all duration-300 h-1.5 rounded-full ${
                    currentSlide === i ? "w-8 bg-white" : "w-2 bg-white/40"
                  }`}
                  onClick={() => setCurrentSlide(i)}
                />
              );
            })}
          </div>

          {/* Navigation Arrows */}
          {/* <div className="flex gap-3">
            <button
              className="w-10 h-10 flex items-center justify-center rounded-full border border-[#333]/20 bg-white text-[#333] hover:bg-gray-100 transition-all shadow-sm active:scale-90"
              onClick={prevSlide}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18L9 12L15 6" />
              </svg>
            </button>
            <button
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#333] text-white hover:bg-black transition-all shadow-md active:scale-90"
              onClick={nextSlide}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18L15 12L9 6" />
              </svg>
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default NewsSlider;
