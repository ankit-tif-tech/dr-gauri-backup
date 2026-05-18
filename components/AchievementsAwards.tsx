'use client';
import React, { useEffect, useRef, useState } from 'react';

const logos = [
  '/Images/Container (8).png',
  '/Images/Container (9).png',
  '/Images/Group 1000005999.png',
  '/Images/Group 1000006001.png',
  '/Images/award 1.png',
  '/Images/award 2.png',
];

const AchievementsAwards = () => {
  const [scrollRotation, setScrollRotation] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll animation (DESKTOP ONLY)
  useEffect(() => {
    if (isMobile) return; // 🚫 Disable animation on mobile

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (rect.top < viewportHeight && rect.bottom > 0) {
        const progress = Math.min(
          Math.max(
            (viewportHeight - rect.top) /
              (viewportHeight + rect.height),
            0
          ),
          1
        );
        setScrollRotation(progress * 35);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  return (
    <section
      ref={sectionRef}
      id='awards'
      className="relative w-full bg-white py-16 md:py-24 overflow-hidden"
    >
      {/* ================= MOBILE STATIC LAYOUT ================= */}
      {isMobile ? (
        <div className="px-6 text-center">
          
          {/* Top 3 Logos */}
          <div className="grid grid-cols-3 mb-10">
            {logos.slice(0, 3).map((src, i) => (
              <img key={i} src={src} className="w-full h-auto" />
            ))}
          </div>

          {/* Title */}
          <div className="mb-10">
            <div className="flex items-center justify-center gap-2">
              <img
                src="/Images/trophy.png"
                alt="Trophy"
                className="w-8 h-8"
              />
              <h2 className="text-3xl font-semibold text-[#333] leading-tight">
                Achievements <br /> and Awards
              </h2>
            </div>

            <p className="mt-4 text-base text-[#333333A1] leading-relaxed">
              Dr. Gauri Agarwal’s relentless efforts in revolutionising
              fertility care have been widely recognised across the industry.
            </p>
          </div>

          {/* Bottom 3 Logos */}
          <div className="grid grid-cols-3 gap-6">
            {logos.slice(3, 6).map((src, i) => (
              <img key={i} src={src} className="w-full h-auto" />
            ))}
          </div>
        </div>
      ) : (
        /* ================= DESKTOP ROTATING CIRCLE ================= */
        <div className="relative w-[700px] h-[700px] mx-auto flex items-center justify-center">
          
          {/* Center Text */}
          <div className="absolute z-10 text-center max-w-[450px]">
            <div className="flex items-center justify-center gap-3">
              <img
                src="/Images/trophy.png"
                alt="Trophy"
                className="w-14 h-14"
              />
              <h2 className="text-5xl font-semibold text-[#333] leading-tight">
                Achievements <br /> and Awards
              </h2>
            </div>

            <p className="mt-6 text-lg text-[#333333A1] leading-relaxed">
              Dr. Gauri Agarwal’s relentless efforts in revolutionising
              fertility care have been widely recognised across the industry.
            </p>
          </div>

          {/* Circular Logos */}
          {logos.map((src, i) => {
            const total = logos.length;
            const baseAngle = (360 / total) * i;
            const currentAngle = baseAngle + scrollRotation;

            return (
              <div
                key={i}
                className="absolute transition-transform duration-500 ease-out"
                style={{
                  transform: `
                    rotate(${currentAngle}deg)
                    translate(315px)
                    rotate(${-currentAngle}deg)
                  `,
                }}
              >
                <div className="w-52 hover:scale-105 transition-all duration-300">
                  <img
                    src={src}
                    alt="award-icon"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default AchievementsAwards;