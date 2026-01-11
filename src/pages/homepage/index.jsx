import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import PopularRoutes from './components/PopularRoutes';
import TourPackages from './components/TourPackages';
import TempoTravellerRoutes from './components/TempoTravellerRoutes';
import ForceUrbaniaRoutes from './components/ForceUrbaniaRoutes';
import LuxuryCabs from './components/LuxuryCabs';
import TaxiServices from './components/TaxiServices';

const Homepage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Advait Travels - Premium Taxi Booking & Travel Services in North India</title>
        <meta 
          name="description" 
          content="Book premium taxi services across North India with Advait Travels. One-way trips, round trips, local tours, tempo travellers, and luxury Force Urbania vehicles. Trusted since 2015." 
        />
        <meta 
          name="keywords" 
          content="taxi booking, North India travel, Advait Travels, tempo traveller, Force Urbania, intercity taxi, airport transfer, Amritsar to Delhi, Chandigarh to Manali" 
        />
        <meta property="og:title" content="Advait Travels - Your Trusted Journey Companion" />
        <meta property="og:description" content="Premium taxi booking and travel services across North India" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          <PopularRoutes />
          <TourPackages />
          <TempoTravellerRoutes />
          <ForceUrbaniaRoutes />
          <LuxuryCabs />
          <TaxiServices />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;