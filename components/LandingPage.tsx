import React from 'react';
import Hero from './Hero';
import SemiCircleArcSection from './SemiCircleArcSection';
import Footer from './Footer';
import HerInitiatives from './HerInitiatives';
import AchievementsAwards from './AchievementsAwards';
import NewsSlider from './NewsSlider';
import HealthyLife from './HealthyLife';
import DuringCovid from './DuringCovid';
import SuccessStories from './SuccessStories';
import HealthyBabies from './HealthyBabies';
import Podcasts from './Podcasts';
import Stories from './Stories';
import CTA from './CTA';
// import Test from './Test';

const LandingPage = () => {
  return (
    <div className="w-full ">
      <Hero />

      <SemiCircleArcSection />

      <CTA />

      {/* <Stories /> */}

      <HerInitiatives />

      <Podcasts />

      <HealthyBabies />

      <SuccessStories />

      <DuringCovid />

      <HealthyLife />

      <NewsSlider />

      <AchievementsAwards />
      {/* <Test /> */}

      <Footer />
    </div>
  );
};

export default LandingPage;
