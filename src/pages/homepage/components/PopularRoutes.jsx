import React from 'react';
import { useNavigate } from 'react-router-dom';

const PopularRoutes = () => {
  const navigate = useNavigate();

  const routes = [
  {
    from: "Delhi",
    to: "Ludhiana",
    distance: "310 km",
    duration: "5-6 hours",
    price: '₹ 4500/-',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14b18b859-1768360067219.png",
    imageAlt: "Ludhiana cityscape with vibrant markets and Punjab architecture",
    popular: true,
    slug: "delhi-ludhiana"
  },
  {
    id: 1,
    from: 'Chandigarh',
    to: 'Haridwar',
    price: '₹ 3500/-',
    image: "https://images.unsplash.com/photo-1703196565814-b066044e23a1",
    alt: 'Scenic mountain road leading to Haridwar with lush green hills and winding highway',
    slug: "chandigarh-haridwar"
  },
  {
    id: 2,
    from: 'Chandigarh',
    to: 'Shimla',
    price: '₹ 2500/-',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a81da4db-1766896152231.png",
    alt: 'Beautiful Shimla hill station with colonial architecture and pine trees',
    slug: "chandigarh-shimla"
  },
  {
    id: 3,
    from: 'Delhi',
    to: 'Chandigarh',
    price: '₹ 3200/-',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e4b44811-1765086929447.png",
    alt: 'Modern Chandigarh cityscape with wide roads and planned architecture',
    slug: "delhi-chandigarh"
  },
  {
    id: 4,
    from: 'Chandigarh',
    to: 'Amritsar',
    price: '₹ 3200/-',
    image: "https://images.unsplash.com/photo-1689141083335-fc7aa682b166",
    alt: 'Golden Temple Amritsar illuminated at night with reflection in sacred pool',
    slug: "chandigarh-amritsar"
  },
  {
    id: 5,
    from: 'Delhi Airport',
    to: 'Chandigarh',
    price: '₹ 3200/-',
    image: "https://images.unsplash.com/photo-1713690677756-6a7584c69359",
    alt: 'Modern airport terminal with airplanes and departure gates',
    slug: "delhi-airport-chandigarh"
  },
  {
    id: 6,
    from: 'Chandigarh',
    to: 'Delhi Airport',
    price: '₹ 3200/-',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17bf2e2e1-1767343191639.png",
    alt: 'Airport runway with commercial aircraft ready for departure',
    slug: "chandigarh-delhi-airport"
  },
  {
    id: 7,
    from: 'Chandigarh',
    to: 'Delhi',
    price: '₹ 3200/-',
    image: "https://images.unsplash.com/photo-1647243293830-23881332919e",
    alt: 'Delhi India Gate monument with surrounding gardens and pathways',
    slug: "chandigarh-delhi"
  },
  {
    id: 8,
    from: 'Delhi',
    to: 'Kharar',
    price: '₹ 3500/-',
    image: "https://images.unsplash.com/photo-1631817903810-d905d8fb4770",
    alt: 'Peaceful Punjab countryside road with green fields and rural landscape',
    slug: "delhi-kharar"
  },
  {
    id: 10,
    from: 'Chandigarh',
    to: 'Noida',
    price: '₹ 3800/-',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_166502265-1764840883500.png",
    alt: 'Modern Noida cityscape with high-rise buildings and urban infrastructure',
    slug: "chandigarh-noida"
  },
  {
    id: 11,
    from: 'Chandigarh',
    to: 'Jammu',
    price: '₹ 4200/-',
    image: "https://images.unsplash.com/photo-1655734362762-d10280c91c8f",
    alt: 'Scenic Jammu landscape with mountains and historic temples',
    slug: "chandigarh-jammu"
  },
  {
    id: 12,
    from: 'Chandigarh',
    to: 'Manali',
    price: '₹ 4500/-',
    image: "https://images.unsplash.com/photo-1662828755858-6e0efcd113bd",
    alt: 'Beautiful Manali valley with snow-capped mountains and pine forests',
    slug: "chandigarh-manali"
  }];


  const handleBookRoute = (route) => {
    // Navigate to dynamic route detail page using slug
    if (route?.slug) {
      navigate(`/route/${route?.slug}`);
    }
  };

  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-500 mb-10">
          One Way Popular Routes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes?.map((route) =>
          <div
            key={route?.id}
            onClick={() => handleBookRoute(route)}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105">

              <div className="relative h-48 overflow-hidden">
                <img
                src={route?.image}
                alt={route?.alt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />

              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 text-center mb-3">
                  {route?.from} To {route?.to}
                </h3>
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-1">Fare Start -</p>
                  <p className="text-2xl font-bold text-blue-600">{route?.price}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default PopularRoutes;