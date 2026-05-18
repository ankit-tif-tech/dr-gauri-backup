import Head from 'next/head';
import LandingPage from '@/components/LandingPage';

export default function Home() {
  return (
    <>
      <Head>
        <title>Dr.Gauri Agarwal - Seeds of Innocens IVF</title>
        <meta
          name="description"
          content="Best IVF Centre in Delhi - Dr.Gauri Agarwal IVF offers world-class fertility treatments with 78% success rate. Free consultation available."
        />
      </Head>
      <LandingPage />
    </>
  );
}
