import React, { useEffect } from 'react';
import SEO from '../../components/SEO';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import PopularRoutes from './components/PopularRoutes';
import TourPackages from './components/TourPackages';
import TempoTravellerRoutes from './components/TempoTravellerRoutes';
import ForceUrbaniaRoutes from './components/ForceUrbaniaRoutes';
import LuxuryCabs from './components/LuxuryCabs';
import TaxiServices from './components/TaxiServices';
import CustomerReviews from './components/CustomerReviews';

const Homepage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Advait Travels",
    "image": `${window.location?.origin}/assets/images/image-1768073645428.png`,
    "@id": window.location?.origin,
    "url": window.location?.origin,
    "telephone": "+91-79986-66660",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "h No -39, new shivpuri",
      "addressLocality": "Ludhiana",
      "addressRegion": "Punjab",
      "postalCode": "141008",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 30.7333,
      "longitude": 76.7794
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      window.location?.origin
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "250"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Taxi Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Airport Taxi Service",
            "description": "24/7 airport taxi hire service in Chandigarh"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Force Urbania Booking",
            "description": "Luxury Force Urbania for group travel"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Tempo Traveller",
            "description": "Comfortable tempo traveller for outstation trips"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Outstation Taxi",
            "description": "Reliable outstation cab booking services"
          }
        }
      ]
    }
  };

  return (
    <>
      <SEO
        title="Advait Travels - Best Taxi Service in Chandigarh | 24/7 Cab Booking"
        description="Book premium taxi services in Chandigarh with Advait Travels. 24/7 airport taxi, Force Urbania, Tempo Traveller, local cabs, and outstation packages to Manali, Delhi, Shimla, Amritsar. Trusted, safe, and affordable cab booking."
        keywords="taxi service Chandigarh, cab booking Chandigarh, airport taxi Chandigarh, online cab booking, Force Urbania booking, Tempo Traveller Chandigarh, Chandigarh to Manali taxi, Chandigarh to Delhi cab, Chandigarh to Shimla taxi, outstation taxi, wedding car rental, corporate cab service, 24/7 taxi service"
        ogTitle="Advait Travels - Best Taxi Service in Chandigarh | Book Now"
        ogDescription="Trusted taxi service provider in Chandigarh. Book airport taxi, Force Urbania, Tempo Traveller, and outstation cabs. Available 24/7 with experienced drivers."
        ogUrl={window.location?.origin}
        canonicalUrl={window.location?.origin}
        structuredData={structuredData}
      />
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <HeroSection />
          <PopularRoutes />
          <TourPackages />
          <TempoTravellerRoutes />
          <ForceUrbaniaRoutes />
          <LuxuryCabs />
          <CustomerReviews />
          <TaxiServices />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;