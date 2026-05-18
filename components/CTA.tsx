import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import doctor from '@/public/CTA/gauri.svg';
import bgImage from '@/public/CTA/baby.png';

const CTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section
      ref={ref}
      className=" -mt-32 relative w-full bg-white overflow-hidden h-[450px] sm:h-[550px] md:h-[600px] lg:h-[652px]"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none top-[60px] sm:top-[70px] md:top-[80px] lg:top-[25px]">
        <Image
          src={bgImage}
          alt="Baby background"
          className="w-[600px] sm:w-[800px] md:w-[950px] lg:w-[1100px] max-w-none"
          priority
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 top-[280px] sm:top-[360px] md:top-[430px] lg:top-[480px]">
        <div className="relative flex items-end h-[120px] sm:h-[130px] md:h-[140px] lg:h-[150px]">
          {/* LEFT BAR */}
          <div className="relative flex-1 h-[70px] sm:h-[80px] md:h-[90px] lg:h-[180px] rounded-l-[24px] sm:rounded-l-[28px] md:rounded-l-[30px] lg:rounded-l-[32px] overflow-hidden bg-transparent">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{
                duration: 1.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{ originX: 1 }}
              className="absolute inset-0 bg-[#0B9DEB]"
            />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4 sm:px-6 md:px-8 lg:px-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[68px] font-medium mr-[29px]">
                20+
              </h2>
              <p className="text-[10px] sm:text-xs md:text-[32px] text-center whitespace-nowrap mr-[54px]">
                Years of experience
              </p>
            </div>
          </div>

          {/* RIGHT BAR */}
          <div className="relative flex-1 h-[70px] sm:h-[80px] md:h-[90px] lg:h-[180px] rounded-r-[24px] sm:rounded-r-[28px] md:rounded-r-[30px] lg:rounded-r-[32px] overflow-hidden bg-transparent">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{
                duration: 1.1,
                ease: [0.25, 0.1, 0.25, 1],
                delay: 0.08,
              }}
              style={{ originX: 0 }}
              className="absolute inset-0 bg-[#6A1BFF]"
            />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4 sm:px-6 md:px-8 lg:px-12">
              <h2 className="text-xs sm:text-2xl md:text-3xl lg:text-[68px] font-medium ml-[50px] sm:ml-[150px]">
                20,000+
              </h2>
              <p className="text-[10px] sm:text-xs md:text-[32px] text-center whitespace-nowrap ml-[65px] sm:ml-[150px]">
                Healthy babies delivered
              </p>
            </div>
          </div>

          {/* CENTER IMAGE */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-20">
            <Image
              src={doctor}
              alt="Doctor"
              className="w-[200px] sm:w-[240px] md:w-[300px] lg:w-[360px]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
