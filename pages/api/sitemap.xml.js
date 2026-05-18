import { INIT_URL } from '@/constant'
async function generateSiteMap() {
  return `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
   <sitemap>
      <loc>${INIT_URL}/api/sitemaps/pages-sitemap.xml</loc>
   </sitemap>
     <sitemap>
      <loc>${INIT_URL}/api/google-news/newssitemap.xml</loc>
   </sitemap>
   <sitemap>
      <loc>${INIT_URL}/api/sitemaps/lattest-news-sitemap.xml</loc>
   </sitemap>
      <sitemap>
     <loc>${INIT_URL}/api/rss-feed/latest-news</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/api/sitemaps/category-sitemap.xml</loc>
   </sitemap>

   <sitemap>
     <loc>${INIT_URL}/lifestyle/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/business/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/religion/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/entertainment/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/sports/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/state/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/international/news/sitemap.xml</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/national/news/sitemap.xml</loc>
   </sitemap>
\
   
 <sitemap>
     <loc>${INIT_URL}/category/himachal/feed</loc>
   </sitemap>
    <sitemap>
     <loc>${INIT_URL}/category/election/feed</loc>
   </sitemap> <sitemap>
     <loc>${INIT_URL}/category/politics/feed</loc>
   </sitemap> 
   <sitemap>
     <loc>${INIT_URL}/category/utility/feed</loc>
   </sitemap>
   <sitemap>
     <loc>${INIT_URL}/category/crime/feed</loc>
   </sitemap>
    <sitemap>
     <loc>${INIT_URL}/category/category/feed</loc>
   </sitemap>
    <sitemap>
     <loc>${INIT_URL}/category/sports/feed</loc>
   </sitemap> 
     <sitemap>
     <loc>${INIT_URL}/category/religion/feed</loc>
   </sitemap> 
     <sitemap>
     <loc>${INIT_URL}/category/job/feed</loc>
   </sitemap> 
   <sitemap>
     <loc>${INIT_URL}/category/job/rashifal</loc>
   </sitemap> 
</sitemapindex>`
}

export default async function SiteMap(req, res) {
  const sitemap = await generateSiteMap()
  res.setHeader('Content-Type', 'text/xml')
  res.write(sitemap)
  res.end()
}
