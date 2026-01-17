import React from 'react';
import { useNavigate } from 'react-router-dom';




const ServicesOverview = () => {
  const navigate = useNavigate();

  const services = [
  {
    id: 'oneway',
    title: 'One Way Taxi',
    icon: 'ArrowRight',
    description: 'Single journey to your destination with no return charges. Perfect for airport transfers and intercity travel.',
    image: "https://images.unsplash.com/photo-1718199602347-0f01c7d61246",
    imageAlt: 'Modern white sedan taxi parked on clean city street with professional driver standing beside vehicle in formal uniform',
    features: ['No Return Fare', 'Flexible Timing', 'Multiple Stops', 'AC Vehicles'],
    startingPrice: '₹10/km',
    popular: true
  },
  {
    id: 'roundtrip',
    title: 'Round Trip',
    icon: 'ArrowLeftRight',
    description: 'Complete round trip package with return journey included. Ideal for weekend getaways and family vacations.',
    image: "https://images.unsplash.com/photo-1730398788158-636f17a40716",
    imageAlt: 'Silver SUV driving on scenic mountain highway with snow-capped peaks in background and clear blue sky',
    features: ['Return Included', 'Multi-day Packages', 'Driver Allowance', 'Toll Included'],
    startingPrice: '₹12/km',
    popular: false
  },
  {
    id: 'local',
    title: 'Local Tours',
    icon: 'MapPin',
    description: 'City sightseeing packages with experienced local guides. Explore tourist attractions at your own pace.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13855c021-1766538774837.png",
    imageAlt: 'Tourist group with guide exploring historic monument with ancient architecture and colorful traditional clothing visible',
    features: ['4/8/12 Hour Packages', 'Local Guide', 'Popular Spots', 'Customizable'],
    startingPrice: '₹1,500',
    popular: false
  },
  {
    id: 'tempo',
    title: 'Tempo Traveller',
    icon: 'Users',
    description: 'Spacious 12-17 seater vehicles perfect for group travel, family functions, and corporate events.',
    image: "https://images.unsplash.com/photo-1672907639417-61dc56837ec0",
    imageAlt: 'White tempo traveller minibus with large windows parked in front of modern building with group of passengers boarding',
    features: ['12-17 Seater', 'Push Back Seats', 'AC & Music', 'Luggage Space'],
    startingPrice: '₹18/km',
    popular: true
  },
  {
    id: 'urbania',
    title: 'Force Urbania',
    icon: 'Sparkles',
    description: 'Luxury 13-seater vehicle with premium interiors. The ultimate choice for comfortable group journeys.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1be0024a8-1767645973805.png",
    imageAlt: 'Luxurious black Force Urbania vehicle with chrome accents and tinted windows parked at upscale hotel entrance',
    features: ['13 Seater Luxury', 'Recliner Seats', 'LED Lighting', 'Premium Comfort'],
    startingPrice: '₹25/km',
    popular: false
  }];


  const handleServiceClick = (serviceId) => {
    navigate('/service-selection', { state: { selectedService: serviceId } });
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-down">
          <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 mb-4">
            Our Premium Services
          </h2>
          <p className="text-gray-600 text-lg">
            Choose from our wide range of taxi and travel services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services?.map((service, index) => (
            <div
              key={index}
              onClick={() => {
                navigate(service?.path);
                window.scrollTo(0, 0);
              }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover-lift border-2 border-transparent hover:border-blue-400 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden image-zoom">
                <img
                  src={service?.image}
                  alt={service?.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-lg transition-transform duration-300 group-hover:translate-x-2">
                    {service?.name}
                  </h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{service?.description}</p>
                <button className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-lg transition-all duration-300 btn-hover transform hover:scale-105">
                  Explore Service
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

};

export default ServicesOverview;