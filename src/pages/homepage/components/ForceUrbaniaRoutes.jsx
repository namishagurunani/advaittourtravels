import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForceUrbaniaRoutes = () => {
  const navigate = useNavigate();

  const urbaniaRoutes = [
  {
    id: 1,
    from: 'Chandigarh',
    to: 'Manali',
    price: '₹ 32400/-',
    slug: 'chandigarh-manali-urbania',
    image: 'https://images.unsplash.com/photo-1669342623205-470f4ae62681',
    alt: 'Scenic Manali valley with snow-capped mountains and lush green landscapes'
  },
  {
    id: 2,
    from: 'Chandigarh',
    to: 'Shimla',
    price: '₹ 13000/-',
    slug: 'chandigarh-shimla-urbania',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1a81da4db-1766896152231.png',
    alt: 'Beautiful Shimla hill station with colonial architecture and pine trees'
  },
  {
    id: 3,
    from: 'Chandigarh',
    to: 'Amritsar',
    price: '₹ 18700/-',
    slug: 'chandigarh-amritsar-urbania',
    image: 'https://images.unsplash.com/photo-1689141083335-fc7aa682b166',
    alt: 'Golden Temple Amritsar illuminated at night with reflection in sacred pool'
  },
  {
    id: 4,
    from: 'Chandigarh',
    to: 'Dalhousie',
    price: '₹ 43200/-',
    slug: 'chandigarh-dalhousie-urbania',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_189f78386-1767172457483.png',
    alt: 'Dalhousie hill station with colonial charm and panoramic mountain views'
  },
  {
    id: 5,
    from: 'Chandigarh',
    to: 'Mussoorie',
    price: '₹ 28800/-',
    slug: 'chandigarh-mussoorie-urbania',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_193fd62b8-1768082667331.png",
    alt: 'Mussoorie Queen of Hills with scenic mountain views and lush greenery'
  },
  {
    id: 6,
    from: 'Chandigarh',
    to: 'Himachal Pradesh',
    price: '₹ 21600/-',
    slug: 'chandigarh-himachal-urbania',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1b86084a9-1766126936378.png',
    alt: 'Himachal Pradesh scenic mountain landscapes with valleys and peaks'
  },
  {
    id: 7,
    from: 'Chandigarh',
    to: 'Vaishno Devi',
    price: '₹ 36000/-',
    slug: 'chandigarh-vaishnodevi-urbania',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b9e54d8b-1768083988138.png",
    alt: 'Vaishno Devi temple shrine in mountains with pilgrimage path'
  },
  {
    id: 8,
    from: 'Chandigarh',
    to: 'Haridwar',
    price: '₹ 18000/-',
    slug: 'chandigarh-haridwar-urbania',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1461fdc21-1764653949972.png",
    alt: 'Haridwar Ganga Aarti ceremony with devotees and holy river Ganges'
  },
  {
    id: 9,
    from: 'Chandigarh',
    to: 'Char Dham',
    price: '₹ 90000/-',
    slug: 'chandigarh-chardham-urbania',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c40fb940-1765108447477.png",
    alt: 'Char Dham pilgrimage sites in Uttarakhand with temple architecture and mountains'
  },
  {
    id: 10,
    from: 'Chandigarh',
    to: 'Jaipur',
    price: '₹ 43200/-',
    slug: 'chandigarh-jaipur-urbania',
    image: 'https://images.unsplash.com/photo-1706715507275-9a53ca05b7b9',
    alt: 'Jaipur Pink City with Hawa Mahal palace and traditional Rajasthani architecture'
  },
  {
    id: 11,
    from: 'Chandigarh',
    to: 'Agra',
    price: '₹ 43200/-',
    slug: 'chandigarh-agra-urbania',
    image: "https://images.unsplash.com/photo-1724497397722-92b4bdfd067c",
    alt: 'Taj Mahal in Agra with white marble monument and reflection pool'
  },
  {
    id: 12,
    from: 'Chandigarh',
    to: 'Dehradun',
    price: '₹ 16600/-',
    slug: 'chandigarh-dehradun-urbania',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b204476e-1768083987688.png",
    alt: 'Dehradun valley city with Doon valley views and surrounding hills'
  }];


  const handleBookUrbania = (route) => {
    navigate(`/route/${route?.slug}`);
  };

  return (
    <section className="py-12 md:py-16 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-500 mb-10">
          Force Urbania Popular Routes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {urbaniaRoutes?.map((route) =>
          <div
            key={route?.id}
            onClick={() => handleBookUrbania(route)}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 border border-gray-200">

              <div className="relative h-48 overflow-hidden">
                <img
                src={route?.image}
                alt={route?.alt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              <div className="p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-800 text-center mb-3">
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

export default ForceUrbaniaRoutes;