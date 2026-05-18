import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Favicon */}
        <link rel="icon" href="/Images/SOI.webp" />
        <link rel="shortcut icon" href="/Images/SOI.webp" />
        <link rel="apple-touch-icon" href="/Images/SOI.webp" />

        {/* Google Fonts preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Google Ads / gtag.js */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-719316761"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){
                try {
                  dataLayer.push(arguments);
                } catch(e) {
                  console.error('gtag error:', e);
                }
              }
              gtag('js', new Date());
              gtag('config', 'AW-719316761');
            `,
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
