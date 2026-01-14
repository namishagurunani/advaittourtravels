import React from 'react';
import { useNavigate } from 'react-router-dom';

const TourPackages = () => {
  const navigate = useNavigate();

  const tourPackages = [
  {
    id: 1,
    destination: 'Chandigarh To Dalhousie',
    price: '₹ 9000/-',
    slug: 'chandigarh-dalhousie',
    image: "https://images.unsplash.com/photo-1684703155964-295375d953a4",
    alt: 'Scenic view of Dalhousie hill station with snow-capped mountains and pine forests'
  },
  {
    id: 2,
    destination: 'Chandigarh To Dharamshala',
    price: '₹ 7000/-',
    slug: 'chandigarh-dharamshala',
    image: "https://images.unsplash.com/photo-1724650116699-fefc18baf2e9",
    alt: 'Beautiful Dharamshala landscape with Tibetan monasteries and Himalayan backdrop'
  },
  {
    id: 3,
    destination: 'Chandigarh To Mussoorie',
    price: '₹ 7000/-',
    slug: 'chandigarh-mussoorie',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_193fd62b8-1768082667331.png",
    alt: 'Mussoorie Queen of Hills with misty mountains and colonial architecture'
  },
  {
    id: 4,
    destination: 'Chandigarh To Nainital',
    price: '₹ 13200/-',
    slug: 'chandigarh-nainital',
    image: "https://images.unsplash.com/photo-1725030121608-cad875019e01",
    alt: 'Nainital lake surrounded by hills with boats and scenic mountain views'
  },
  {
    id: 5,
    destination: 'Chandigarh To Himachal Pradesh',
    price: '₹ 7000/-',
    slug: 'chandigarh-himachal',
    image: "https://images.unsplash.com/photo-1442949471470-e4fc71555d6b",
    alt: 'Himachal Pradesh mountain valleys with green meadows and snow peaks'
  },
  {
    id: 6,
    destination: 'Chandigarh To Amritsar',
    price: '₹ 7000/-',
    slug: 'chandigarh-amritsar',
    image: 'https://images.unsplash.com/photo-1689141083335-fc7aa682b166',
    alt: 'Golden Temple Amritsar illuminated at night with reflection in sacred pool'
  },
  {
    id: 7,
    destination: 'Chandigarh To Delhi',
    price: '₹ 6000/-',
    slug: 'chandigarh-delhi',
    image: 'https://images.unsplash.com/photo-1647243293830-23881332919e',
    alt: 'Delhi India Gate monument with surrounding gardens and pathways'
  },
  {
    id: 8,
    destination: 'Chandigarh To Agra',
    price: '₹ 12000/-',
    slug: 'chandigarh-agra',
    image: "https://images.unsplash.com/photo-1724497397722-92b4bdfd067c",
    alt: 'Taj Mahal Agra white marble monument with reflection pool and gardens'
  },
  {
    id: 9,
    destination: 'Chandigarh To Char Dham',
    price: '₹ 25000/-',
    slug: 'chandigarh-chardham',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c40fb940-1765108447477.png",
    alt: 'Char Dham pilgrimage sites with temple architecture in Himalayan mountains'
  },
  {
    id: 10,
    destination: 'Chandigarh To Haridwar',
    price: '₹ 6000/-',
    slug: 'chandigarh-haridwar',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1461fdc21-1764653949972.png",
    alt: 'Haridwar Ganga Aarti with devotees and holy river Ganges'
  },
  {
    id: 11,
    destination: 'Chandigarh To Jaipur',
    price: '₹ 12000/-',
    slug: 'chandigarh-jaipur',
    image: "https://images.unsplash.com/photo-1706715507275-9a53ca05b7b9",
    alt: 'Jaipur Pink City with Hawa Mahal palace and traditional Rajasthani architecture'
  },
  {
    id: 12,
    destination: 'Chandigarh To Vaishno Devi',
    price: '₹ 10000/-',
    slug: 'chandigarh-vaishnodevi',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b9e54d8b-1768083988138.png",
    alt: 'Vaishno Devi temple mountain path with pilgrims and scenic Himalayan views'
  }];


  const handleBookTour = (tour) => {
    navigate(`/route/${tour?.slug}`);
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-orange-500 mb-10">
          Popular Taxi Tour Packages
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tourPackages?.map((tour) =>
          <div
            key={tour?.id}
            onClick={() => handleBookTour(tour)}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105">

              <div className="relative h-48 overflow-hidden">
                <img
                src={tour?.image}
                alt={tour?.alt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" />

              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 text-center mb-3">
                  {tour?.destination}
                </h3>
                <div className="text-center">
                  <p className="text-gray-600 text-sm mb-1">Fare Start -</p>
                  <p className="text-2xl font-bold text-blue-600">{tour?.price}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TourPackages;