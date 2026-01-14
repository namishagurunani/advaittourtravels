import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SEO from '../../components/SEO';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import AppImage from '../../components/AppImage';
import ContactSection from '../../components/ContactSection';
import { ChevronDown, ChevronUp } from 'lucide-react';

const CityDetail = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [cityName]);

  const cityData = {
    chandigarh: {
      name: 'Ludhiana',
      title: 'Taxi Service in Ludhiana',
      subtitle: 'Taxi Service in Ludhiana | Local Cab Service in Ludhiana | One Way Taxi Service Ludhiana - Advait Tour and Travels',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dab7fc8f-1768337149171.png",
      alt: 'Rock Garden sculpture in Ludhiana - famous tourist attraction with colorful mosaic art',
      heading: 'One Way Taxi From Ludhiana',
      description: 'Best taxi service in Ludhiana: Combining Comfort with Convenience',
      content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Ludhiana. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
      callToAction: 'Want to book an intercity road trip from Ludhiana? Let\'s chat!',
      expandedContent: {
        title: 'One-way cabs from Ludhiana',
        description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Ludhiana, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.',
        vehicles: [
        {
          name: 'Maruti Dzire',
          description: 'This compact sedan offers excellent mileage of 20+ Km/l. Featuring a small build, it\'s perfect for navigating around the tight streets and high-traffic highways in Ludhiana. If you are traveling solo or with a family, this will be the perfect option, especially if you are driving on the narrow, hilly roads of Himachal.'
        },
        {
          name: 'Toyota Etios',
          description: 'This 4-seater sedan offers a comfortable and smooth ride, thanks to the durable Toyota engine. The large legroom at the rear will help you relax throughout the trip, without feeling cramped. With no risks of sudden breakdowns, it\'s perfect for long journeys.'
        },
        {
          name: 'Maruti Brezza',
          description: 'With a high ground clearance and a compact, SUV-style body, Maruti Brezza features a spacious interior with upholstered seats for maximum comfort. It offers a strong mileage, perfect for city to hill travel, like to Manali and Shimla. If you want wallet-friendly taxi tour packages in Ludhiana, this will be your best option!'
        },
        {
          name: 'Maruti Ertiga',
          description: 'This 7-seater SUV comes with foldable rear seats that will increase the trunk capacity to accommodate up to 5 luggage bags. Rear AC vents and the SmartPlay infotainment system will keep your road trip comfortable and entertaining. If you are traveling with your family of 5 or a large group of 6 people, Ertiga is the best option.'
        },
        {
          name: 'Kia Carens',
          description: 'Let\'s travel in style with our taxi tour packages in Ludhiana! We have handpicked the Kia Carens to let you watch the changing scenery from the sunroof. The ventilated seats will keep you warm during a chilly morning. What\'s more, the modern interior build will keep you comfortable for long North India road trips.'
        },
        {
          name: 'Innova Crysta',
          description: 'Powered by the legendary Toyota engine, Crysta offers a comfortable and smooth ride. Its plush interior will lull you into a deep slumber in no time. This cab option has set the benchmark for intercity travel from Ludhiana and is one of the most chosen cars from our fleet.'
        },
        {
          name: 'Innova Hycross',
          description: 'The hybrid engine makes this car the perfect combination of economy and performance. If you want to take a nap during the road trip, its silent cabin will create the perfect mood. What\'s more, the panoramic sunroof will give you a direct visual of the beautiful scenery outside.'
        },
        {
          name: 'Fortuner',
          description: 'This high-end full-size SUV comes with 4X4 capabilities for off-road travel. Thanks to the advanced suspension systems, you won\'t feel the jerks while traveling on a bumpy road. Do not worry, as our drivers are skilled in maneuvering this large car in tight spaces.'
        }]

      },
      routes: [
      { destination: 'Faridabad', fare: 3700 },
      { destination: 'Ghaziabad', fare: 3700 },
      { destination: 'Noida', fare: 3800 },
      { destination: 'Gurugram', fare: 3800 },
      { destination: 'Delhi', fare: 3200 },
      { destination: 'Ambala', fare: 1600 },
      { destination: 'Baddi', fare: 2000 },
      { destination: 'Haridwar', fare: 0 },
      { destination: 'Jammu', fare: 4200 },
      { destination: 'Ludhiana', fare: 2200 },
      { destination: 'Manali', fare: 4500 },
      { destination: 'Pathankot', fare: 3500 }],

      tourPackages: [
      { destination: 'Dalhousie', fare: 9000 },
      { destination: 'Amarnath', fare: 18000 },
      { destination: 'Dharamshala', fare: 7000 },
      { destination: 'Shimla', fare: 5500 },
      { destination: 'Mussoorie', fare: 7000 },
      { destination: 'Nainital', fare: 13200 },
      { destination: 'Manali', fare: 7500 },
      { destination: 'Himachal Pradesh', fare: 7000 },
      { destination: 'Amritsar', fare: 7000 },
      { destination: 'Golden Temple Amritsar', fare: 7000 },
      { destination: 'Delhi Airport', fare: 6000 },
      { destination: 'Delhi', fare: 6000 }],

      tempoRoutes: [
      { destination: 'Amritsar', fare: 14000 },
      { destination: 'Dalhousie', fare: 33600 },
      { destination: 'Delhi Airport', fare: 14000 },
      { destination: 'Delhi', fare: 14000 },
      { destination: 'Dharamshala', fare: 21000 },
      { destination: 'Kasol', fare: 22400 },
      { destination: 'Khatu Shyam', fare: 30800 },
      { destination: 'Mathura', fare: 22400 },
      { destination: 'Mussoorie', fare: 22400 },
      { destination: 'Salasar Balaji', fare: 30800 },
      { destination: 'Shimla', fare: 16800 },
      { destination: 'Takhat Sachkhand Sri Hazur Sahib', fare: 123200 }],

      urbaniaRoutes: [
      { destination: 'Manali', fare: 32400 },
      { destination: 'Shimla', fare: 12960 },
      { destination: 'Dharamshala', fare: 43200 },
      { destination: 'Amritsar', fare: 18720 },
      { destination: 'Dalhousie', fare: 43200 },
      { destination: 'Mussoorie', fare: 28800 },
      { destination: 'Himachal Pradesh', fare: 21600 },
      { destination: 'Khatu Shyam', fare: 43200 },
      { destination: 'Salasar Balaji', fare: 43200 },
      { destination: 'Kasol', fare: 43200 },
      { destination: 'Delhi Airport', fare: 18720 },
      { destination: 'Delhi', fare: 18000 }]

    }
  };

  const city = cityData?.[cityName?.toLowerCase()] || cityData?.chandigarh;

  const handleViewCabs = (destination) => {
    navigate('/car-selection', { state: { route: { from: city?.name, to: destination } } });
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Advait Tour and Travels - ${city?.name}`,
    "description": city?.description,
    "telephone": "+91-79986-66660",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": city?.name,
      "addressRegion": "Punjab",
      "addressCountry": "IN"
    }
  };

  return (
    <>
      <SEO
        title={`${city?.title} | ${city?.subtitle}`}
        description={`${city?.description}. ${city?.content}`}
        keywords={`taxi service ${city?.name?.toLowerCase()}, cab booking ${city?.name?.toLowerCase()}, ${city?.name?.toLowerCase()} taxi, ${city?.name?.toLowerCase()} cab service, one way taxi ${city?.name?.toLowerCase()}`}
        canonicalUrl={`${window.location?.origin}/city/${cityName?.toLowerCase()}`}
        structuredData={structuredData}
        ogTitle={`${city?.title} | ${city?.subtitle}`}
        ogDescription={`${city?.description}. ${city?.content}`}
        ogUrl={`${window.location?.origin}/city/${cityName?.toLowerCase()}`} />
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        {/* Hero Section with Blue Background and City Image */}
        <div className="relative bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 overflow-hidden mt-16 sm:mt-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[400px] py-12">
              {/* Left Content */}
              <div className="text-white">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                  {city?.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-blue-100">
                  {city?.subtitle}
                </p>
              </div>
              
              {/* Right Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="w-full max-w-md lg:max-w-lg">
                  <AppImage
                    src={city?.image}
                    alt={city?.alt}
                    className="w-full h-auto rounded-lg shadow-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <main className="py-8 sm:py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            {/* Main Content Section */}
            <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                  {city?.heading}
                </h2>
                
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">
                  {city?.description}
                </h3>
                
                <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-3 sm:mb-4">
                  {city?.content}
                </p>
                
                <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-4 sm:mb-6">
                  {city?.callToAction}
                </p>

                {/* One-way cabs section header */}
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {city?.expandedContent?.title}
                </h3>

                {/* Read More Button */}
                {!showFullDescription &&
                <div className="text-center my-6 sm:my-8">
                    <button
                    onClick={() => setShowFullDescription(true)}
                    className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg text-sm sm:text-base">
                      Read More
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                }

                {/* Expanded Content with Vehicle Descriptions */}
                {showFullDescription &&
                <div className="mt-4 sm:mt-6 animate-fadeIn">
                    <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6">
                      {city?.expandedContent?.description}
                    </p>
                    
                    {/* Vehicle Descriptions */}
                    <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                      {city?.expandedContent?.vehicles?.map((vehicle, index) =>
                    <div key={index} className="border-l-4 border-blue-500 pl-3 sm:pl-4">
                          <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                            {vehicle?.name}
                          </h4>
                          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                            {vehicle?.description}
                          </p>
                        </div>
                    )}
                    </div>
                    
                    <div className="text-center">
                      <button
                      onClick={() => setShowFullDescription(false)}
                      className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg text-sm sm:text-base">
                        Show Less
                        <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    </div>
                  </div>
                }
              </div>
            </div>

            {/* Route Cards with VIEW CABS buttons */}
            <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {city?.routes?.map((route, index) =>
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                        {city?.name} to {route?.destination}
                      </h3>
                      <p className="text-gray-600 mb-1 text-sm sm:text-base">Fare Start from</p>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                        ₹{route?.fare}/- only.
                      </p>
                      <button
                      onClick={() => handleViewCabs(route?.destination)}
                      className="w-full py-2.5 sm:py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-colors duration-300 text-sm sm:text-base">
                        VIEW CABS
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Taxi Tour Packages Section */}
            <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
                Taxi Tour Packages From {city?.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {city?.tourPackages?.map((tour, index) =>
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                        {city?.name} To {tour?.destination}
                      </h3>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                        ₹ {tour?.fare}/-
                      </p>
                      <button
                      onClick={() => handleViewCabs(tour?.destination)}
                      className="w-full py-2.5 sm:py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-colors duration-300 text-sm sm:text-base">
                        VIEW CABS
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tempo Traveller Section */}
            <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                  Tempo Traveller From {city?.name}
                </h2>
                
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">
                  Tempo traveler from {city?.name?.toLowerCase()} : Road trips for groups
                </h3>
                
                <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed mb-3 sm:mb-4">
                  Worried about traveling in a large group? Our tempo traveler in {city?.name?.toLowerCase()} is here to put your worries to an end! We offer four different options in terms of the seating capacity and the car type. Explore our tempo-specific fleet below to make the best choice for your upcoming road trip.
                </p>
                
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  Tempo traveler
                </h4>
                
                <div className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                  <p>
                    At Advait Tour and Travels, you will get a tempo traveler in {city?.name?.toLowerCase()} having three configuration options, namely 12, 17, 20, and 26 seaters.
                  </p>
                  <p>
                    The spacious legroom will help you sit comfortably. Keep all your hand luggage in the overhead cabin and take a nap.
                  </p>
                  <p>
                    All our tempo variants are available with AC, which is why you won't have to worry about the sweltering heat outside.
                  </p>
                  <p>
                    USB chargers and a music system will be there to keep you entertained throughout the long road journeys.
                  </p>
                  <p>
                    What's more, the high ground clearance of the Tempo Traveler makes it perfect for hilly regions of Kashmir and Himachal.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {city?.tempoRoutes?.map((route, index) =>
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                        {city?.name} To {route?.destination}
                      </h3>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                        ₹ {route?.fare}/-
                      </p>
                      <button
                      onClick={() => handleViewCabs(route?.destination)}
                      className="w-full py-2.5 sm:py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-colors duration-300 text-sm sm:text-base">
                        VIEW CABS
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Force Urbania Section */}
            <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
              <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 mb-6 sm:mb-8">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                  Force Urbania From {city?.name}
                </h2>
                
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">
                  Force Urbania from {city?.name?.toLowerCase()} : Road trips for groups
                </h3>
                
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                  Force Urbania
                </h4>
                
                <div className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                  <p>
                    If you want to travel in style and luxury, Force Urbania in {city?.name?.toLowerCase()} is your go-to option. At Advait Tour and Travels, we have 12-seater and 16-seater car options to ensure you can go on a comfortable road trip with your large group.
                  </p>
                  <p>
                    It takes the comfort statement to the next level with aircraft-style recliner seats, large headroom, and wide aisle space.
                  </p>
                  <p>
                    The soft suspension system makes Force Urbania in {city?.name?.toLowerCase()} ideal for intercity travel to hilly regions, like Manali, Shimla, and Jammu.
                  </p>
                  <p>
                    Our cars are tested for safety and always maintained in their best condition.
                  </p>
                  <p>
                    Play songs from your favorite playlist with the touchscreen infotainment system and turn an otherwise boring trip into an enjoyable experience.
                  </p>
                  <p>
                    Planning a road trip can be overwhelming. So, do not worry and explore our different tour packages at Advait Tour and Travels. Choose the best car option that will meet all your needs in one go!
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {city?.urbaniaRoutes?.map((route, index) =>
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    <div className="p-4 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                        {city?.name} To {route?.destination}
                      </h3>
                      <p className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                        ₹ {route?.fare}/-
                      </p>
                      <button
                      onClick={() => handleViewCabs(route?.destination)}
                      className="w-full py-2.5 sm:py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold rounded-lg transition-colors duration-300 text-sm sm:text-base">
                        VIEW CABS
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Visitor's Guide Text - Left Aligned */}
            <div className="max-w-6xl mx-auto mb-8 sm:mb-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 text-left">
                Visitor's Guide
              </h3>
            </div>
          </div>
        </main>

        {/* Contact Section with Blue Background */}
        <ContactSection />

        <Footer />
      </div>
    </>);


};

export default CityDetail;