import { FacebookEventScript } from 'tif-seo/scripts'

import Head from 'next/head'
import seoConfig from '@seoConfig'
export const LayoutWrapperUpper = () => {
   const isProduction = process.env.NEXT_PUBLIC_ENV === 'PROD'
   const shouldNoindex = !isProduction
   console.log('SEO Config:', seoConfig)
   return (
      <>
         <Head>
            {/* Always add robots meta tag */}
            {shouldNoindex ? (
               <meta name="robots" content="noindex, nofollow" />
            ) : (
               <meta name="robots" content="max-image-preview:large" />
            )}

            {/* Always add Google site verification */}

            {isProduction && (
               <>
                  <meta
                     name="google-site-verification"
                     content={seoConfig?.GoogleDomainVerificationCode}
                  />

                  <meta
                     property="fb:pages"
                     content={seoConfig?.FacebookPageId}
                  />

                  <meta property="og:locale" content={seoConfig?.OgLocale} />

                  <meta
                     name="facebook-domain-verification"
                     content={seoConfig?.FacebookDomainVerification}
                  />
                  {seoConfig?.MicrosoftBingVerification && (
                     <meta
                        name="msvalidate.01"
                        content={seoConfig?.MicrosoftBingVerification}
                     />
                  )}
                  {/* Favicons and App Icons */}
                  <link
                     rel="apple-touch-icon"
                     sizes="180x180"
                     href="/apple-touch-icon.png"
                  />
                  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
                  <link
                     rel="icon"
                     type="image/png"
                     sizes="96x96"
                     href="/favicon-96x96.png"
                  />
                  <link rel="shortcut icon" href="/favicon.ico" />

                  <link
                     rel="mask-icon"
                     href="/safari-pinned-tab.svg"
                     color="#2E58FF"
                  />
                  <meta name="msapplication-TileColor" content="#2E58FF" />
                  <meta name="theme-color" content="#ffffff" />

                  {/* Google Tag Manager */}
                  {seoConfig.GoogleTagManager && (
                     <script
                        dangerouslySetInnerHTML={{
                           __html: `
                    (function(w,d,s,l,i){
                      w[l]=w[l]||[];
                      w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
                      var f=d.getElementsByTagName(s)[0],
                         j=d.createElement(s),
                         dl=l!='dataLayer'?'&l='+l:'';
                      j.async=true;
                      j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                      f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','${seoConfig.GoogleTagManager}');
                  `,
                        }}
                     />
                  )}

                  {/* Google Analytics 4 */}
                  {seoConfig.GoogleAnalyticsId && (
                     <>
                        <script
                           async
                           src={`https://www.googletagmanager.com/gtag/js?id=${seoConfig.GoogleAnalyticsId}`}
                        ></script>
                        <script
                           dangerouslySetInnerHTML={{
                              __html: `
                      window.dataLayer = window.dataLayer || [];
                      function gtag(){dataLayer.push(arguments);}
                      gtag('js', new Date());
                      gtag('config', '${seoConfig.GoogleAnalyticsId}', {
                        page_title: document.title,
                        page_location: window.location.href
                      });
                    `,
                           }}
                        />
                     </>
                  )}

                  {/* Twitter Pixel */}
                  {seoConfig.TwitterAdsPixel && (
                     <script
                        dangerouslySetInnerHTML={{
                           __html: `
                    !function(e,t,n,s,u,a){
                      e.twq||(s=e.twq=function(){
                        s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
                      },s.version='1.1',
                      s.queue=[],u=t.createElement(n),u.async=!0,
                      u.src='https://static.ads-twitter.com/uwt.js',
                      a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))
                    }(window,document,'script');
                    twq('config','${seoConfig.TwitterAdsPixel}');
                  `,
                        }}
                     />
                  )}

                  {/* Facebook Pixel */}
                  {seoConfig.FacebookPixelCode && (
                     <script
                        dangerouslySetInnerHTML={{
                           __html: `
                    !function(f,b,e,v,n,t,s)
                    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)}(window, document,'script',
                    'https://connect.facebook.net/en_US/fbevents.js');
                    fbq('init', '${seoConfig.FacebookPixelCode}');
                    fbq('track', '${seoConfig.FbeventspageView}');
                  `,
                        }}
                     />
                  )}

                  {/* Initial GA Event */}
                  {seoConfig.GoogleAnalyticsId && (
                     <script
                        dangerouslySetInnerHTML={{
                           __html: `
                    // Wait for gtag to be available
                    window.addEventListener('load', function() {
                      if (typeof gtag !== 'undefined') {
                        gtag('event', 'page_view', {
                          page_title: document.title,
                          page_location: window.location.href
                        });
                      }
                    });
                  `,
                        }}
                     />
                  )}
               </>
            )}
         </Head>

         {/* GTM NoScript - Production Only */}
         {isProduction &&
            seoConfig.GoogleTagManager &&
            seoConfig.GoogleTagManager !== 'DEFAULT' && (
               <noscript>
                  <iframe
                     src={`https://www.googletagmanager.com/ns.html?id=${seoConfig.GoogleTagManager}`}
                     height="0"
                     width="0"
                     style={{ display: 'none', visibility: 'hidden' }}
                  />
               </noscript>
            )}

         {/* Facebook Event Script - Production Only */}
         {isProduction &&
            seoConfig.FacebookPixelCode &&
            seoConfig.FacebookPixelCode !== 'DEFAULT' && (
               <FacebookEventScript />
            )}
      </>
   )
}
