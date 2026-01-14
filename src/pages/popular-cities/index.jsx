import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../components/SEO';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import AppImage from '../../components/AppImage';
import { MapPin, Phone } from 'lucide-react';

const PopularCities = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const cities = [
  {
    name: 'Chandigarh',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dab7fc8f-1768337149171.png",
    alt: 'Rock Garden sculpture in Chandigarh - famous tourist attraction with colorful mosaic art'
  },
  {
    name: 'Delhi',
    image: "https://images.unsplash.com/photo-1703083664356-a15a04d42e4c",
    alt: 'India Gate monument in Delhi at sunset with reflection'
  },
  {
    name: 'Shimla',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_127fa262d-1764855710087.png",
    alt: 'Shimla hill station with colonial architecture and mountain views'
  },
  {
    name: 'Manali',
    image: "https://images.unsplash.com/photo-1662828755858-6e0efcd113bd",
    alt: 'Manali valley with snow-capped mountains and pine forests'
  },
  {
    name: 'Jammu',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b9e54d8b-1768083988138.png",
    alt: 'Vaishno Devi temple in Jammu with devotees and mountain backdrop'
  },
  {
    name: 'Haridwar',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1be9d0262-1768145557671.png",
    alt: 'Har Ki Pauri ghat in Haridwar with evening aarti ceremony'
  },
  {
    name: 'Patiala',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f5d8b44-1768145561104.png",
    alt: 'Qila Mubarak fort in Patiala with traditional Punjabi architecture'
  },
  {
    name: 'Mohali',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_15117a63c-1768145557796.png",
    alt: 'Modern cityscape of Mohali with cricket stadium'
  },
  {
    name: 'Amritsar',
    image: "https://images.unsplash.com/photo-1689141083335-fc7aa682b166",
    alt: 'Golden Temple in Amritsar illuminated at night with reflection in holy pool'
  },
  {
    name: 'Dehradun',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b204476e-1768083987688.png",
    alt: 'Dehradun valley with Doon School and Himalayan foothills'
  }];


  const handleCityClick = (cityName) => {
    navigate(`/city/${cityName?.toLowerCase()}`);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Popular Cities for Taxi Services",
    "description": "Top taxi services available in major cities across North India",
    "itemListElement": cities?.map((city, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Place",
        "name": city?.name
      }
    }))
  };

  return (
    <>
      <SEO
        title="Popular Cities - Top Taxi Services by City | Advait Tour and Travels"
        description="Explore premium taxi services in popular cities across North India. Book reliable cabs in Chandigarh, Delhi, Shimla, Manali, Jammu, Haridwar, Patiala, Mohali, Amritsar, and Dehradun. 24/7 service available."
        keywords="taxi service chandigarh, cab booking delhi, shimla taxi, manali cab service, jammu taxi booking, haridwar cab, patiala taxi, mohali cab service, amritsar taxi, dehradun cab booking"
        canonicalUrl={`${window.location?.origin}/popular-cities`}
        ogTitle="Popular Cities - Top Taxi Services by City | Advait Tour and Travels"
        ogDescription="Explore premium taxi services in popular cities across North India. Book reliable cabs in Chandigarh, Delhi, Shimla, Manali, Jammu, Haridwar, Patiala, Mohali, Amritsar, and Dehradun. 24/7 service available."
        ogUrl={`${window.location?.origin}/popular-cities`}
        structuredData={structuredData} />

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="py-20 bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto px-4">
            {/* Header Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
                Popular Cities
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-6">
                Top Taxi Services by City
              </h2>
            </div>

            {/* City Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
              {cities?.map((city, index) =>
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => handleCityClick(city?.name)}>

                  {/* City Image */}
                  <div className="relative h-48 overflow-hidden">
                    <AppImage
                    src={city?.image}
                    alt={city?.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-white" />
                      <h3 className="text-xl font-bold text-white">{city?.name}</h3>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <button
                    onClick={() => handleCityClick(city?.name)}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-300">

                      View Routes
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 text-center text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                We're here for you 24/7!
              </h3>
              <p className="text-lg mb-6">
                Give us a call anytime
              </p>
              <a
                href="tel:+917998666660"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold text-xl rounded-full hover:bg-gray-100 transition-colors duration-300">

                <Phone className="w-6 h-6" />
                +91-7998666660
              </a>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>);

};

export default PopularCities;