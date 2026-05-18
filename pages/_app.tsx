import type { AppProps } from 'next/app';
import { Inter } from 'next/font/google';
import '../styles/globals.css';
import '../components/Footer.css';
import '../components/SuccessStories.css';
import '../components/Stories.css';
import '../components/SemiCircleArcSection.css';
import '../components/HerInitiatives.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} antialiased`}>
      <Component {...pageProps} />
    </div>
  );
}
