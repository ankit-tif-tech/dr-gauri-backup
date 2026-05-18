import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import image1 from '@/public/Images/news/image.png';
import image2 from '@/public/Images/news/image2.png';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getNewsWidget } from '@/utils/api/common';

const NewsPage = () => {
  const [search, setSearch] = useState('');
  const [newsItems, setNewsItems] = useState([]);
  const filteredNews = newsItems.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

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
    <>
      <Head>
        <title>In the News - Dr.Gauri Agarwal</title>
        <meta name="description" content="Latest news and media coverage about Dr.Gauri Agarwal and Seeds of Innocens IVF." />
      </Head>

      <Navbar />

      <section className="bg-white pt-24 pb-8">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-18">

          {/* Header + Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-6">
            <h1 className="text-3xl md:text-5xl font-medium text-[#333]">
              In the News
            </h1>

            <div className="relative w-full md:w-[350px]">
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-[#00AF87]"
              />

              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="8" cy="8" r="7" />
                <line x1="13" y1="13" x2="17" y2="17" />
              </svg>
            </div>
          </div>

          {/* News Grid */}
          {filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredNews.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="relative w-full aspect-[608/388]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <p className="mt-4 text-[#333] font-medium text-lg leading-snug line-clamp-2 group-hover:text-[#00AF87] transition-colors">
                    {item.title}
                  </p>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-10 text-lg">
              No news found.
            </p>
          )}

        </div>
      </section>

      <Footer />
    </>
  );
};

export default NewsPage;
