module.exports = {
   siteUrl: process.env.NEXT_PUBLIC_INIT_URL,
   deploymentType: process.env.NEXT_PUBLIC_ENV,
   apiBaseUrl: process.env.NEXT_PUBLIC_API_URL,
   imgBaseUrl: process.env.NEXT_PUBLIC_IMG_URI,
   publicationName: 'Dr Gauri Agarwal',

   // Analytics Configuration
   GoogleTagManager: 'DEFAULT',
   GoogleAnalyticsId: 'DEFAULT',
   GoogleDomainVerificationCode: 'DEFAULT',
   FacebookPixelCode: 'DEFAULT',
   TwitterAdsPixel: 'DEFAULT', // Set to actual Twitter Pixel ID or "DEFAULT" to skip
   FacebookPageId: 'DEFAULT', // Set to actual FB Page ID or "DEFAULT" to skip
   FacebookDomainVerification: 'DEFAULT', // Set to actual code or "DEFAULT" to skip
   GoogleAdsensePubId: 'DEFAULT', // Set to actual AdSense ID or "DEFAULT" to skip
   MicrosoftClarityId: 'DEFAULT', // Set to actual Clarity ID or "DEFAULT" to skip
   MicrosoftBingVerification: 'DEFAULT', // Set to actual Clarity ID or "DEFAULT" to skip
   // Event Configuration
   FbeventspageView: 'PageView',
   TwitterCode: 'twq',

   publicationLanguage: 'hi',
   OgLocale: 'hi_IN',

   feeds: [
      {
         type: 'rss-category',
         path: '/category/:id/feed',
         endpoint: '/api/seo/feeds/rss/category-feed.xml?id=:id',
      },
      {
         type: 'rss-section',
         path: '/home/:location/feed',
         endpoint: '/api/seo/feeds/rss/section-feed.xml?location=:location',
      },
      {
         type: 'google-news',
         path: '/google-news.xml',
         endpoint: '/api/seo/google-news/newssitemap.xml',
      },
   ],

   sitemaps: [
      {
         type: 'section',
         path: '/home/:location/sitemap.xml',
         endpoint: '/api/seo/sitemaps/section-sitemap.xml?location=:location',
      },
      {
         type: 'category-news',
         path: '/:slug/news/sitemap.xml',
         endpoint: '/api/seo/sitemaps/category-news.xml?slug=:slug',
      },
      {
         type: 'category-index',
         path: '/category-sitemap.xml',
         endpoint: '/api/seo/sitemaps/category-sitemap.xml',
      },
   ],

   // Sitemap Configuration
   sitemapConfig: {
      // Base Configuration - Applied to all sitemaps
      base: {
         timeoutMs: 30000,
         maxYear: new Date().getFullYear(),
         cacheDuration: 3600,
         language: 'hi',
      },

      // Content-specific configurations
      types: {
         posts: {
            maxPosts: 50000,
            minYear: 2020,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
         googleNews: {
            maxPosts: 1000,
            minYear: 2020,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
         allNews: {
            maxPosts: 50000,
            minYear: 2020,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
         images: {
            maxPosts: 50000,
            minYear: 2020,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
         postImages: {
            maxPosts: 50000,
            minYear: 2020,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
         videos: {
            maxPosts: 50000,
            minYear: 2022,
            startDate: '2024-06-01',
            apiEndpoint: '/api/live-video/search',
         },
         webStories: {
            maxPosts: 50000,
            minYear: 2021,
            startDate: '2024-01-01',
            apiEndpoint: '/api/live-image/search',
         },
         photoGallery: {
            maxPosts: 50000,
            minYear: 2021,
            startDate: '2024-01-01',
            apiEndpoint: '/api/live-image/search',
         },
         category: {
            maxPosts: 1000,
            apiEndpoint: '/api/live/category/',
         },
         rssFeed: {
            maxPosts: 100,
            maxCategoryIdLength: 100,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
         rssCategoryFeed: {
            maxPosts: 100,
            apiEndpoint: '/api/article/searchcategory',
         },
         rssTagFeed: {
            maxPosts: 100,
            apiEndpoint: '/api/article/searchtag',
         },
         section: {
            maxPosts: 50000,
            startDate: '2024-10-17',
            apiEndpoint: '/api/article/search',
         },
      },
   },
}
