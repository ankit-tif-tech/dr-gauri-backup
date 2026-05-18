import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

const Stories = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);

            // stop observing after first appearance
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="tedx" className="stories-section" ref={sectionRef}>
      <div className="stories-image-container">
        <Image
          src="/Images/tedx.png"
          alt="Story"
          width={1920}
          height={1080}
          className="stories-image stories-image-desktop w-full h-auto"
        />
        <Image
          src="/Images/MobileTedX.png"
          alt="Story Mobile"
          width={800}
          height={600}
          className="stories-image stories-image-mobile"
        />
        <div className="stories-images-wrapper">
          <Image
            src="/Images/tedx.png"
            alt="Background"
            width={1920}
            height={1080}
            className="stories-image stories-image-background"
          />
          <Image
            src="/Images/stage.png"
            alt="Story"
            width={1920}
            height={1080}
            className={`stories-image stories-image-stage ${isVisible ? "slide-up" : ""}`}
          />
          <Image
            src="/Images/audience.png"
            alt="Story"
            width={1920}
            height={1080}
            className={`stories-image stories-image-audience ${
              isVisible ? "slide-up-delayed" : ""
            }`}
          />
        </div>
        <div className="stories-overlay">
          <div className="stories-content-left">
            <h3 className="stories-title">
              Years of Practice, <br /> Thousands of Stories
            </h3>
            <hr className="stories-divider" />
            <p className="stories-description">
              Dr. Gauri Agarwal, Delhi/NCR fertility specialist with 10+ years’
              experience. Director, IVF at Seeds of Innocence. MBBS, DNB
              Gynecology, Belgian Reproductive Fellow, Singapore Embryology.
            </p>
          </div>
          <div className={`stories-play-right ${isVisible ? "slide-in" : ""}`}>
            <Image
              src="/Images/Play Now Button.png"
              alt="Play"
              width={100}
              height={100}
              className="stories-play-icon"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stories;
