import React from "react";
import Image from "next/image";
import bulb from "@/public/Images/Initiative/bulb.png";
import image1 from "@/public/Images/innovation/1.svg";
import image2 from "@/public/Images/innovation/2.svg";
import image3 from "@/public/Images/innovation/3.svg";
import banner from "@/public/Images/mission/banner.svg";
import Link from "next/link";

const HerInitiatives = () => {
  return (
    <section id="initiatives" className="her-initiatives">
      <div className="her-initiatives-container">
        <div className="mb-2 w-full px-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-sf-pro-display font-medium text-[#333333]">
            <span className="relative inline-block px-2 py-2">
              {/* Bulb Icon */}
              <Image
                className="absolute
          top-1/2 -translate-y-1/2
          -left-4 sm:-left-6 md:-left-8
          w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 lg:w-20 lg:h-20
          object-contain z-20"
                src={bulb}
                width={80}
                height={80}
                alt="bulb"
              />
              <span className="relative  text-4xl sm:text-6xl ">
                Her Initiatives
              </span>
            </span>
          </h1>
        </div>
        <div className="her-initiatives-images">
          <div className="her-initiatives-image">
            <Link
              href="https://seedsofinnocens.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
            <Image
              src={image1}
              alt="Our Initiatives"
              width={412}
              height={660}
              className="w-[412px] h-[660px] object-contain"
              unoptimized
            />
            </Link>
          </div>
          <div className="her-initiatives-image">
            <Link
              href="https://genestringlab.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={image2}
                alt="Our Initiatives"
                width={412}
                height={660}
                className="w-[412px] h-[660px] object-contain"
                unoptimized
              />
            </Link>
          </div>
          <div className="her-initiatives-image">
            <Link
              href="https://homeivf.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
            <Image
              src={image3}
              alt="Our Initiatives"
              width={412}
              height={660}
              className="w-[412px] h-[660px] object-contain"
              unoptimized
            />
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden sm:flex max-w-7xl lg:max-w-[1440px] bg-[#F7F7F5] mx-auto mt-[100px] rounded-2xl py-5 md:py-[32px] px-6 font-sf-pro-display flex flex-col md:flex-row items-center gap-10 relative ">
        {/* Text Content */}
        <div className="flex-1 z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Seeds of Innocens Academy
          </h1>
          <p className="text-base sm:text-lg font-normal text-gray-600 leading-relaxed max-w-5xl">
            An expert-led Embryology Training Program, designed for aspiring
            embryologists, lab technicians, and medical professionals. It offers
            hands-on experience, teaches essential skills, and keeps you updated
            with the latest techniques in fertility and IVF.
          </p>
        </div>

        {/* Image Wrapper */}
        {/* Mobile: relative & centered | Desktop: absolute & pinned to bottom-right */}
        <div className="relative md:absolute md:right-0 md:bottom-0 w-full max-w-[343px] h-[250px] sm:h-[326px] shrink-0">
          <Image
            src={banner}
            alt="banner"
            fill
            className="object-contain md:object-cover rounded-2xl"
            priority
          />
        </div>
      </div>
      <div className="block sm:hidden max-w-7xl lg:max-w-[1440px] bg-[#F7F7F5] mx-auto mt-[100px] rounded-2xl py-5 md:py-[32px] px-6 font-sf-pro-display relative">
        {/* TEXT */}
        <div className="max-w-[95%] md:max-w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 ">
            Seeds of Innocens Academy
          </h1>
          <p className="text-base sm:text-lg font-normal text-gray-600 max-w-[60%] ">
            An expert-led Embryology Training Program, designed for aspiring
            embryologists, lab technicians, and medical professionals. It offers
            hands-on experience, teaches essential skills, and keeps you updated
            with the latest techniques in fertility and IVF.
          </p>
        </div>

        {/* IMAGE (mobile overlay right) */}
        <div className="absolute top-30 right-4 w-[200px] h-[200px] md:static md:w-full md:h-[326px]">
          <Image
            src={banner}
            alt="banner"
            fill
            className="object-contain md:object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HerInitiatives;
