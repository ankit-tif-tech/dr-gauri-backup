import React, { useEffect, useState, useRef, useCallback } from 'react';
import Head from 'next/head';
import { getAngelSliderWidget } from '@/utils/api/common';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ITEMS_PER_PAGE = 6;

const GalleryPage = () => {
  const [allImages, setAllImages] = useState([]);
  const [visibleImages, setVisibleImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef<IntersectionObserver | null>(null);

  // Fetch API Data
  useEffect(() => {
    const fetchData = async () => {
      const res = await getAngelSliderWidget();

      if (res?.data?.cards) {
        const formatted = res.data.cards.map((item, index) => ({
          id: index + 1,
          image: item.image,
          title: item.title,
        }));

        setAllImages(formatted);
        setVisibleImages(formatted.slice(0, ITEMS_PER_PAGE));

        if (formatted.length <= ITEMS_PER_PAGE) {
          setHasMore(false);
        }
      }
    };

    fetchData();
  }, []);

  // Load More Images
  const loadMoreImages = useCallback(() => {
    if (loading || !hasMore) return;

    setLoading(true);

    setTimeout(() => {
      const nextPage = page + 1;
      const start = 0;
      const end = nextPage * ITEMS_PER_PAGE;

      const newImages = allImages.slice(start, end);

      setVisibleImages(newImages);
      setPage(nextPage);

      if (end >= allImages.length) {
        setHasMore(false);
      }

      setLoading(false);
    }, 800);
  }, [page, allImages, loading, hasMore]);

  // Intersection Observer
  const lastImageRef = useCallback(
    (node) => {
      if (loading) return;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMoreImages();
        }
      });

      if (node && observer.current) {
        observer.current.observe(node);
      }
    },
    [loading, hasMore, loadMoreImages],
  );

  return (
    <>
      <Head>
        <title>Gallery - Dr.Gauri Agarwal</title>
        <meta name="description" content="Gallery of Dr.Gauri Agarwal - Angels She Brought Into the World." />
      </Head>

      <Navbar />

      <section className="w-full min-h-screen bg-white py-10 px-4 sm:px-6 md:px-10 mt-10">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-10">
          <h1 className="mt-4 text-3xl md:text-5xl font-semibold text-[#333] leading-tight">
            <span className="text-[#E93C50] font-bold">Angels She Brought</span>{' '}
            Into the World
          </h1>
        </div>

        {/* Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleImages.map((item, index) => {
            const isLast = index === visibleImages.length - 1;

            return (
              <div
                ref={isLast ? lastImageRef : null}
                key={item.id}
                className="group overflow-hidden rounded-3xl bg-gray-100 shadow-lg"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Title */}
                  <div className="absolute bottom-0 left-0 p-5 z-10">
                    <h2 className="text-white text-lg md:text-xl font-semibold leading-snug">
                      {item.title}
                    </h2>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Loader */}
        {loading && (
          <div className="flex justify-center items-center py-10">
            <div className="w-10 h-10 border-4 border-[#E93C50]/30 border-t-[#E93C50] rounded-full animate-spin"></div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
};

export default GalleryPage;
