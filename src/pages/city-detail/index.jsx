import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SEO from '../../components/SEO';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Phone, ChevronDown, ChevronUp, MapPin, Car, Clock, Shield, Star } from 'lucide-react';

const CityDetail = () => {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [cityName]);

  const cityData = {
    chandigarh: {
      name: 'Chandigarh',
      title: 'Taxi Service in Chandigarh',
      subtitle: 'Taxi Service in Chandigarh | Local Cab Service in Chandigarh | One Way Taxi Service Chandigarh - Advait Tour and Travels',
      heading: 'One Way Taxi From Chandigarh',
      description: 'Best taxi service in Chandigarh: Combining Comfort with Convenience',
      content: 'Intercity travel in India can be quite tiring, especially when it comes to road trips. That\'s why Advait Tour and Travels brings here the best-in-class taxi service in Chandigarh. With a diverse fleet, we ensure our cars can accommodate a small family of four or a large group of 21 co-travelers. With over a decade of experience, we prioritize our clients\' safety and comfort above all else. To achieve this, we have handpicked the tempos and taxis for our traveler fleet. Every car is maintained in optimal condition without sacrificing functionality or hygiene.',
      callToAction: 'Want to book an intercity road trip from Chandigarh? Let\'s chat!',
      expandedContent: {
        title: 'One-way cabs from Chandigarh',
        description: 'Whether you are traveling to Gurugram or Jammu, our one-way cabs are the most convenient. We offer a range of seating capacities to suit your needs. So, you can now travel solo or with your family without worrying about any hiccups during the trip. Choose from 8 different cab options for our taxi service in Chandigarh, including Maruti Dzire, Maruti Ertiga, Innova Crysta, and Fortuner.'
      },
      vehicles: [
      {
        name: 'Maruti Dzire',
        description: 'This compact sedan offers excellent mileage of 20+ Km/l. Featuring a small build, it\'s perfect for navigating around the tight streets and high-traffic highways in Chandigarh. If you are traveling solo or with a family, this will be the perfect option, especially if you are driving on the narrow, hilly roads of Himachal.',
        image: 'https://img.rocket.new/generatedImages/rocket_gen_img_18a7e19cb-1766947963493.png',
        alt: 'Red Maruti Suzuki Swift Dzire sedan for Chandigarh taxi service'
      },
      {
        name: 'Toyota Etios',
        description: 'This 4-seater sedan offers a comfortable and smooth ride, thanks to the durable Toyota engine. The large legroom at the rear will help you relax throughout the trip, without feeling cramped. With no risks of sudden breakdowns, it\'s perfect for long journeys.',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a63064ec-1765611596240.png",
        alt: 'White Toyota Etios sedan for comfortable taxi rides'
      },
      {
        name: 'Maruti Brezza',
        description: 'With a high ground clearance and a compact, SUV-style body, Maruti Brezza features a spacious interior with upholstered seats for maximum comfort. It offers a strong mileage, perfect for city to hill travel, like to Manali and Shimla. If you want wallet-friendly taxi tour packages in Chandigarh, this will be your best option!',
        image: "https://images.unsplash.com/photo-1642345810417-eecf7dda339b",
        alt: 'Grey Maruti Brezza compact SUV for hill station travel'
      },
      {
        name: 'Maruti Ertiga',
        description: 'This 7-seater SUV comes with foldable rear seats that will increase the trunk capacity to accommodate up to 5 luggage bags. Rear AC vents and the SmartPlay infotainment system will keep your road trip comfortable and entertaining. If you are traveling with your family of 5 or a large group of 6 people, Ertiga is the best option.',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_13eca7b6b-1768153111383.png",
        alt: 'Maruti Ertiga 7-seater MPV for family travel'
      },
      {
        name: 'Kia Carens',
        description: 'Let\'s travel in style with our taxi tour packages in Chandigarh! We have handpicked the Kia Carens to let you watch the changing scenery from the sunroof. The ventilated seats will keep you warm during a chilly morning. What\'s more, the modern interior build will keep you comfortable for long North India road trips.',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_112d5e0f1-1766989336716.png",
        alt: 'Silver Kia Carens MPV with sunroof for luxury travel'
      },
      {
        name: 'Innova Crysta',
        description: 'Powered by the legendary Toyota engine, Crysta offers a comfortable and smooth ride. Its plush interior will lull you into a deep slumber in no time. This cab option has set the benchmark for intercity travel from Chandigarh and is one of the most chosen cars from our fleet.',
        image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b3e4a36e-1768153113501.png",
        alt: 'White Toyota Innova Crysta premium MPV'
      },
      {
        name: 'Innova Hycross',
        description: 'The hybrid engine makes this car the perfect combination of economy and performance. If you want to take a nap during the road trip, its silent cabin will create the perfect mood. What\'s more, the panoramic sunroof will give you a direct visual of the beautiful scenery outside.',
        image: 'https://img.rocket.new/generatedImages/rocket_gen_img_10b3582ff-1764720422661.png',
        alt: 'Toyota Innova Hycross hybrid MPV with panoramic sunroof'
      },
      {
        name: 'Fortuner',
        description: 'This high-end full-size SUV comes with 4X4 capabilities for off-road travel. Thanks to the advanced suspension systems, you won\'t feel the jerks while traveling on a bumpy road. Do not worry, as our drivers are skilled in maneuvering this large car in tight spaces.',
        image: "https://images.unsplash.com/photo-1651742425034-8bf38f70f746",
        alt: 'Toyota Fortuner luxury SUV with 4X4 capability'
      }],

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
    "telephone": "+91-7998666660",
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
        
        {/* Hero Section with Gradient Background */}
        <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          
          <div className="relative container mx-auto px-4 py-20 md:py-28">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <MapPin className="w-5 h-5" />
                <span className="text-sm font-medium">Premium Taxi Services</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                {city?.title}
              </h1>
              
              <p className="text-xl text-blue-100 mb-2">
                {city?.subtitle}
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <Clock className="w-5 h-5 text-blue-200" />
                  <span className="text-sm font-medium">24/7 Available</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <Shield className="w-5 h-5 text-blue-200" />
                  <span className="text-sm font-medium">Safe & Secure</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-3 rounded-lg">
                  <Star className="w-5 h-5 text-blue-200" />
                  <span className="text-sm font-medium">Top Rated</span>
                </div>
              </div>
              
              <a
                href="tel:+917998666660"
                className="inline-flex items-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-105">
                <Phone className="w-6 h-6" />
                Call Now: +91-7998666660
              </a>
            </div>
          </div>
        </div>

        <main className="py-16">
          <div className="container mx-auto px-4">
            {/* Main Content Section */}
            <div className="max-w-5xl mx-auto mb-16">
              <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-12 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full"></div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    {city?.heading}
                  </h2>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-semibold text-orange-500 mb-4">
                  {city?.description}
                </h3>
                
                <p className="text-gray-700 text-lg leading-relaxed mb-4">
                  {city?.content}
                </p>
                
                <p className="text-blue-600 font-semibold mb-6">
                  {city?.callToAction}
                </p>

                {/* Read More Section */}
                {!showFullDescription &&
                <button
                  onClick={() => setShowFullDescription(true)}
                  className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    Read More
                    <ChevronDown className="w-5 h-5" />
                  </button>
                }

                {showFullDescription &&
                <div className="mt-8 animate-fadeIn">
                    <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 mb-6">
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                        {city?.expandedContent?.title}
                      </h3>
                      <p className="text-gray-700 text-lg leading-relaxed mb-6">
                        {city?.expandedContent?.description}
                      </p>
                      <button
                      onClick={() => setShowFullDescription(false)}
                      className="flex items-center gap-2 px-8 py-4 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                        Show Less
                        <ChevronUp className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                }
              </div>
            </div>

            {/* One Way Routes */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                  {city?.name} to <span className="text-orange-500">Popular Destinations</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {city?.routes?.map((route, index) =>
                <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2">
                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <Car className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">One Way Trip</span>
                      </div>
                      <h3 className="text-xl font-bold">
                        {city?.name} to {route?.destination}
                      </h3>
                    </div>
                    
                    <div className="p-6">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-1">Fare Starting From</p>
                        <p className="text-3xl font-bold text-orange-500">
                          ₹{route?.fare}/-
                        </p>
                      </div>
                      
                      <button
                      onClick={() => handleViewCabs(route?.destination)}
                      className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform group-hover:scale-105">
                        View Cabs
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tour Packages */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
                  Taxi Tour <span className="text-orange-500">Packages</span> From {city?.name}
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {city?.tourPackages?.map((pkg, index) =>
                <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2">
                    <div className="bg-gradient-to-br from-green-500 to-teal-600 p-6 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Tour Package</span>
                      </div>
                      <h3 className="text-xl font-bold">
                        {city?.name} To {pkg?.destination}
                      </h3>
                    </div>
                    
                    <div className="p-6">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-1">Package Price</p>
                        <p className="text-3xl font-bold text-orange-500">
                          ₹{pkg?.fare}/-
                        </p>
                      </div>
                      
                      <button
                      onClick={() => handleViewCabs(pkg?.destination)}
                      className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform group-hover:scale-105">
                        View Cabs
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tempo Traveller Section */}
            <div className="mb-20">
              <div className="max-w-5xl mx-auto mb-12">
                <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl shadow-2xl p-8 md:p-12 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32"></div>
                  
                  <div className="relative">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                      Tempo Traveller From {city?.name}
                    </h2>
                    <h3 className="text-xl md:text-2xl font-semibold mb-6 text-purple-100">
                      Tempo traveler from {city?.name}: Road trips for groups
                    </h3>
                    <p className="text-purple-100 text-lg leading-relaxed mb-8">
                      Worried about traveling in a large group? Our tempo traveler in {city?.name} is here to put your worries to an end! We offer four different options in terms of the seating capacity and the car type. Explore our tempo-specific fleet below to make the best choice for your upcoming road trip.
                    </p>
                    
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                      <h4 className="text-2xl font-bold mb-4">Tempo traveler Features</h4>
                      <ul className="space-y-3 text-purple-100">
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>At Advait Tour and Travels, you will get a tempo traveler in {city?.name} having three configuration options, namely 12, 17, 20, and 26 seaters.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>The spacious legroom will help you sit comfortably. Keep all your hand luggage in the overhead cabin and take a nap.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>All our tempo variants are available with AC, which is why you won't have to worry about the sweltering heat outside.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>USB chargers and a music system will be there to keep you entertained throughout the long road journeys.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>What's more, the high ground clearance of the Tempo Traveler makes it perfect for hilly regions of Kashmir and Himachal.</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {city?.tempoRoutes?.map((route, index) =>
                <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2">
                    <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-6 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <Car className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Tempo Traveller</span>
                      </div>
                      <h3 className="text-xl font-bold">
                        {city?.name} To {route?.destination}
                      </h3>
                    </div>
                    
                    <div className="p-6">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-1">Starting Price</p>
                        <p className="text-3xl font-bold text-orange-500">
                          ₹{route?.fare}/-
                        </p>
                      </div>
                      
                      <button
                      onClick={() => handleViewCabs(route?.destination)}
                      className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform group-hover:scale-105">
                        View Cabs
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Force Urbania Section */}
            <div className="mb-20">
              <div className="max-w-5xl mx-auto mb-12">
                <div className="bg-gradient-to-br from-amber-600 to-orange-700 rounded-3xl shadow-2xl p-8 md:p-12 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32"></div>
                  
                  <div className="relative">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                      Force Urbania From {city?.name}
                    </h2>
                    <h3 className="text-xl md:text-2xl font-semibold mb-6 text-orange-100">
                      Force Urbania from {city?.name}: Road trips for groups
                    </h3>
                    
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                      <h4 className="text-2xl font-bold mb-4">Force Urbania</h4>
                      <p className="text-orange-100 text-lg leading-relaxed mb-6">
                        If you want to travel in style and luxury, Force Urbania in {city?.name} is your go-to option. At Advait Tour and Travels, we have 12-seater and 16-seater car options to ensure you can go on a comfortable road trip with your large group.
                      </p>
                      <ul className="space-y-3 text-orange-100">
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>It takes the comfort statement to the next level with aircraft-style recliner seats, large headroom, and wide aisle space.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>The soft suspension system makes Force Urbania in {city?.name} ideal for intercity travel to hilly regions, like Manali, Shimla, and Jammu.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>Our cars are tested for safety and always maintained in their best condition.</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                          <span>Play songs from your favorite playlist with the touchscreen infotainment system and turn an otherwise boring trip into an enjoyable experience.</span>
                        </li>
                      </ul>
                      <p className="text-orange-100 mt-6 text-lg">
                        Planning a road trip can be overwhelming. So, do not worry and explore our different tour packages at Advait Tour and Travels. Choose the best car option that will meet all your needs in one go!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {city?.urbaniaRoutes?.map((route, index) =>
                <div key={index} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2">
                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <Car className="w-5 h-5" />
                        <span className="text-sm font-medium opacity-90">Force Urbania</span>
                      </div>
                      <h3 className="text-xl font-bold">
                        {city?.name} To {route?.destination}
                      </h3>
                    </div>
                    
                    <div className="p-6">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-1">Starting Price</p>
                        <p className="text-3xl font-bold text-orange-500">
                          ₹{route?.fare}/-
                        </p>
                      </div>
                      
                      <button
                      onClick={() => handleViewCabs(route?.destination)}
                      className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg transform group-hover:scale-105">
                        View Cabs
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Visitor's Guide / Contact Section */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl shadow-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-10"></div>
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                
                <div className="relative">
                  <h3 className="text-3xl md:text-4xl font-bold mb-3">
                    Visitor's Guide
                  </h3>
                  <p className="text-2xl md:text-3xl font-semibold mb-2 text-blue-100">
                    We're here for you 24/7!
                  </p>
                  <p className="text-xl mb-8 text-blue-200">
                    Give us a call anytime
                  </p>
                  <a
                    href="tel:+917998666660"
                    className="inline-flex items-center gap-3 px-10 py-5 bg-white text-blue-600 font-bold text-xl md:text-2xl rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/50 transform hover:scale-105">
                    <Phone className="w-7 h-7" />
                    +91-7998666660
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>);

};

export default CityDetail;