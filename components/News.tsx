
import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar'
import Footer from './Footer'
import Image from 'next/image';
import image1 from '@/public/Images/news/image.png';
import image2 from '@/public/Images/news/image2.png';
import Link from 'next/link';

const newsItems = [
  {
    id: 1,
    image: '/Images/news/Genetic testing_ The way to make healthy and informed choices in life.png',
    title: 'Genetic Testing: The Way to Make Healthy and Informed Choices in Life',
    link: 'https://timesofindia.indiatimes.com/blogs/voices/genetic-testing-the-way-to-make-healthy-and-informed-choices-in-life/',
  },
  {
    id: 2,
    image:
      'https://static.langimg.com/nbt/thumb/111990429/navbharat-times.jpg?width=700&height=394&resizemode=75',
    title: 'World IVF Day 2024: Dr. Gauri Agarwal on Designer Babies and Egg Freezing',
    link: 'https://navbharattimes.indiatimes.com/lifestyle/family/world-ivf-day-2024-ivf-expert-dr-gauri-agarwal-on-designer-baby-and-egg-freezing-method/articleshow/112002779.cms?story=5',
  },
  {
    id: 3,
    image: '/Images/news/Genetic testing_ The way to make healthy and informed choices in life.png',
    title: "Femina's Fabulous 40: How Dr. Gauri Agarwal is Revolutionizing IVF",
    link: 'https://www.femina.in/trending/feminas-fabulous-40-dr-gauri-agarwal-doctor-246842.html',
  },
  {
    id: 4,
    image: '/Images/news/ivf-genetic-digonostic-centre-tier-ii-tier-iii-india-gauri-agarwal.png',
    title: 'Taking IVF and Genetic Diagnostics to Tier-II and Tier-III India',
    link: 'https://yourstory.com/herstory/2021/09/ivf-genetic-digonostic-centre-tier-ii-tier-iii-india-gauri-agarwal',
  },
  {
    id: 5,
    image: 'https://english.cdn.zeenews.com/sites/default/files/2024/11/27/1592177-ivf.png',
    title: "World's First At-Home IVF Platform Launched by Seeds of Innocence",
    link: 'https://zeenews.india.com/india/ivf-treatment-with-world-s-first-at-home-ivf-platform-launches-2825436.html',
  },
  {
    id: 6,
    image:
      '/Images/news/world-thalassemia-day-advanced-pgt-m-technology-helps-thalassaemic-couples-become-parents.png',
    title: 'World Thalassemia Day: Advanced PGT-M Tech Helps Couples Become Parents',
    link: 'https://health.economictimes.indiatimes.com/news/industry/world-thalassemia-day-advanced-pgt-m-technology-helps-thalassaemic-couples-become-parents/91416991',
  },
  {
    id: 7,
    image:
      '/Images/news/Dr. Gauri Agarwal_ Leading the Way in Infertility and Genetic Solutions.png',
    title: 'Dr. Gauri Agarwal: Leading the Way in Infertility and Genetic Solutions',
    link: 'https://www.janchghar.com/dr-gauri-agarwal/',
  },
  {
    id: 8,
    image:
      '/Images/news/in-conversation-with-dr-gauri-agarwal-fertility-specialist-founder-director-seeds-of-innocence-and-genestrings-diagnostic.png',
    title: 'In Conversation with Dr. Gauri Agarwal: Founder of Genestrings Diagnostic',
    link: 'https://www.bwwellbeingworld.com/article/in-conversation-with-dr-gauri-agarwal-fertility-specialist-founder-director-seeds-of-innocence-and-genestrings-diagnostic-418280',
  },
  {
    id: 9,
    image: image1,
    title: 'Digital Healthcare: Integration of Technology in Fertility and IVF Care',
    link: 'https://www.healthcareradius.in/features/digital-healthcare/fertility-ivf',
  },
  {
    id: 10,
    image:
      'https://news.med.miami.edu/wp-content/uploads/2025/07/img-medical-chatbot-computer-screen.jpg',
    title: 'Putting AI to the Test: Assessing the Ethics of Medical Chatbots',
    link: 'https://news.med.miami.edu/putting-ai-to-the-test-assessing-the-ethics-of-chatbots/',
  },
  {
    id: 11,
    image:
      'https://www.cureindia.com/images/uploads/ckeditor/images/1598361003_Dr Gauri Agarwal.jpg',
    title: 'Meet Dr. Gauri Agarwal: Best IVF and Infertility Specialist in Delhi',
    link: 'https://www.cureindia.com/en/doctors/dr-gauri-agarwal-best-ivf-specialist-in-delhi',
  },
  {
    id: 12,
    image:
      '/Images/news/Women Economic Forum_ Leadership in Healthcare and Reproductive Medicine.png',
    title: 'Women Economic Forum: Leadership in Healthcare and Reproductive Medicine',
    link: 'https://www.wef.org.in/dr-gauri-agarwal/',
  },
  {
    id: 13,
    image: '/Images/news/Select IVF_ Expert Fertility Services and Clinical Excellence.png',
    title: 'Select IVF: Expert Fertility Services and Clinical Excellence',
    link: 'https://selectivf.com/dr-gauri-agarwal/',
  },
  {
    id: 14,
    image: '/Images/news/Integrate AI in reproductive medicine for better outcome.png',
    title: 'Integrate AI in Reproductive Medicine for Better Clinical Outcomes',
    link: 'https://timesofindia.indiatimes.com/blogs/voices/integrate-ai-in-reproductive-medicine-for-better-outcome/',
  },
  {
    id: 15,
    image: '/Images/news/Pregnancy Planning in a Busy World_ Expert Advice for Women.png',
    title: 'Pregnancy Planning in a Busy World: Advice for Modern Women',
    link: 'https://www.business-standard.com/content/press-releases-ani/pregnancy-planning-in-a-busy-world-expert-advice-for-women-on-international-women-s-day-125030800401_1.html',
  },
  {
    id: 16,
    image: 'https://www.indianpharmapost.com/public/uploads/news/2025/07/17380/Dr_Gauri.jpg',
    title: "Seeds of Innocence Launches Asia's First At-Home IVF Platform",
    link: 'https://www.indianpharmapost.com/news/seeds-of-innocence-launches-asias-first-at-home-ivf-platform-17380',
  },
  {
    id: 17,
    image:
      'https://images.onlymyhealth.com/only-my-health-hindi/images/2025/07/26/article/image/risks-of-multiple-embryo-transfer-main-1753519420495.webp',
    title: 'Risks of Multiple Embryo Transfer: IVF Specialist Explains in Detail',
    link: 'https://www.onlymyhealth.com/what-are-the-risks-of-multiple-embryo-transfer-ivf-specialist-dr-gauri-agarwal-explains-in-hindi-12977835816',
  },
  {
    id: 18,
    image: image2,
    title: 'How Dr. Gauri Agarwal is Transforming Fertility Care in India',
    link: 'https://www.womenlisted.com/blog/seeds-of-innocens-how-dr-gauri-agarwal-is-transforming-fertility-care-in-india',
  },
  {
    id: 19,
    image: '/Images/news/Expert IVF Solutions in Ghaziabad_ Dr. Gauri Agarwal Profile.png',
    title: 'Expert IVF Solutions in Ghaziabad: Dr. Gauri Agarwal Profile',
    link: 'https://www.vinsfertility.com/v/uttar-pradesh/nehru-nagar-ghaziabad/doctor/dr-gauri-agarwal',
  },
];
const News = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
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


  return (
    <>
    <Navbar/>
    <section id="news" className="bg-white pt-0 pb-4 md:pt-0 md:pb-0">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-18 flex flex-col items-start overflow-hidden">
        {/* Header */}
        <div className="flex w-full items-center justify-between mb-6 md:mb-8 lg:mb-10">
          <h2 className="pl-2 sm:pl-0 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium text-[#333]">
            In the News
          </h2>
          <Link
            href="/your-page"
            className="group inline-flex text-xl items-center gap-2 relative transition-colors duration-300 hover:text-blue-600"
          >
            See More
            <span className="transition-transform duration-300 text-xl group-hover:translate-x-1">→</span>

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
              <div key={item.id} className="min-w-full md:min-w-[49%] pr-4 md:pr-8">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="w-full rounded-xl  overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="relative w-full aspect-608/388">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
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
              const start = Math.max(0, currentSlide - Math.floor(maxVisible / 2));
              const end = Math.min(newsItems.length, start + maxVisible);

              if (i < start || i >= end) return null;

              return (
                <button
                  key={i}
                  className={`transition-all duration-300 h-1.5 rounded-full ${currentSlide === i
                    ? 'w-8 bg-white'
                    : 'w-2 bg-white/40'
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
    <Footer/>
    </>
  )
}

export default News