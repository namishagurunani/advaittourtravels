import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppImage from '../../../components/AppImage';

const LuxuryCabs = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [itemsPerView, setItemsPerView] = useState(4);

  const luxuryCabs = [
  {
    name: 'Innova Hycross',
    price: '₹21',
    unit: 'km',
    seaters: 6,
    bags: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_128b5b542-1768145556724.png",
    alt: 'White Toyota Innova Hycross luxury SUV with modern design'
  },
  {
    name: 'Kia Carens',
    price: '₹15',
    unit: 'km',
    seaters: 6,
    bags: 5,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10c28221a-1768075340455.png",
    alt: 'Silver Kia Carens MPV with spacious interior and modern features'
  },
  {
    name: 'Innova Crysta',
    price: '₹17',
    unit: 'km',
    seaters: 6,
    bags: 6,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10b3582ff-1764720422661.png",
    alt: 'White Toyota Innova Crysta premium MPV with elegant exterior'
  },
  {
    name: 'Innova Crysta 7+1',
    price: '₹18',
    unit: 'km',
    seaters: 7,
    bags: 6,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10b3582ff-1764720422661.png",
    alt: 'Pearl white Toyota Innova Crysta 7+1 seater with extra luggage capacity'
  },
  {
    name: 'Ertiga',
    price: '₹13',
    unit: 'km',
    seaters: 6,
    bags: 4,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d6569b60-1766504910349.png",
    alt: 'Grey Maruti Suzuki Ertiga compact MPV with efficient design'
  },
  {
    name: 'Swift Dzire',
    price: '₹11',
    unit: 'km',
    seaters: 4,
    bags: 3,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18a7e19cb-1766947963493.png",
    alt: 'Red Maruti Suzuki Swift Dzire sedan with sleek aerodynamic body'
  }];


  const maxIndex = Math.max(0, luxuryCabs?.length - itemsPerView);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(4);
      }
    };

    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    return () => window.removeEventListener('resize', updateItemsPerView);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev >= maxIndex ? 0 : prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, maxIndex]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => prev <= 0 ? maxIndex : prev - 1);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => prev >= maxIndex ? 0 : prev + 1);
  };

  const handleVehicleClick = (cab) => {
    navigate('/vehicle-details', {
      state: {
        vehicle: {
          name: cab?.name === 'Ertiga' ? 'Maruti Ertiga' : cab?.name === 'Swift Dzire' ? 'Maruti Dzire' : cab?.name,
          bags: cab?.bags,
          seats: cab?.seaters,
          image: cab?.image,
          imageAlt: cab?.alt
        }
      }
    });
  };

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
            Our Luxury Cabs
          </h2>
          <p className="text-gray-700 text-lg max-w-4xl mx-auto">
            The Definitive Collection of Chauffeur-Driven Elegance: Unparalleled Luxury, Comfort, and Professionalism Await You
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110"
            aria-label="Previous vehicles">

            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:scale-110"
            aria-label="Next vehicles">

            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden mx-12">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
              }}>

              {luxuryCabs?.map((cab, index) =>
              <div
                key={index}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / itemsPerView}%` }}>

                  <div
                  onClick={() => handleVehicleClick(cab)}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer">
                    {/* Image */}
                    <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-50">
                      <AppImage
                      src={cab?.image}
                      alt={cab?.alt}
                      className="w-full h-full object-contain p-4" />

                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-baseline justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800">
                          {cab?.name}
                        </h3>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-blue-600">
                            {cab?.price}
                          </span>
                          <span className="text-sm text-blue-500 ml-1">
                            {cab?.unit}
                          </span>
                        </div>
                      </div>

                      {/* Specifications */}
                      <div className="flex justify-between text-sm text-gray-600">
                        <div>
                          <span className="font-medium">Seaters :</span>
                          <span className="ml-1">{cab?.seaters}</span>
                        </div>
                        <div>
                          <span className="font-medium">Bag :</span>
                          <span className="ml-1">{cab?.bags}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 })?.map((_, index) =>
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false);
              setCurrentIndex(index);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
            currentIndex === index ? 'w-8 bg-orange-500' : 'w-2 bg-gray-300'}`
            }
            aria-label={`Go to slide ${index + 1}`} />

          )}
        </div>
      </div>
    </section>);

};

export default LuxuryCabs;