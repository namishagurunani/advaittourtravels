import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import CarCard from './components/CarCard';

const SearchResults = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchData = location?.state;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!searchData?.from || !searchData?.to) {
      navigate('/');
    }
  }, [searchData, navigate]);

  const vehiclesByServiceType = {
    oneway: [
    {
      id: 1,
      name: 'Maruti Dzire',
      seats: 4,
      luggage: 3,
      price: 2700,
      image: "https://images.unsplash.com/photo-1732812606620-76b62e4f263e",
      imageAlt: 'White Maruti Dzire sedan car with sleek design parked on city street'
    },
    {
      id: 2,
      name: 'Brezza',
      seats: 4,
      luggage: 4,
      price: 3200,
      image: "https://images.unsplash.com/photo-1642345810417-eecf7dda339b",
      imageAlt: 'Maruti Brezza compact SUV in urban setting with modern design'
    },
    {
      id: 3,
      name: 'Maruti Ertiga',
      seats: 6,
      luggage: 4,
      price: 3500,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10a91d818-1764720425845.png",
      imageAlt: 'Maruti Ertiga MPV with spacious seating capacity parked outdoors'
    },
    {
      id: 4,
      name: 'Kia Carens',
      seats: 6,
      luggage: 5,
      price: 4100,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10c28221a-1768075340455.png",
      imageAlt: 'Kia Carens premium MPV with modern styling and comfortable interiors'
    },
    {
      id: 5,
      name: 'Innova Crysta',
      seats: 6,
      luggage: 6,
      price: 4600,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_144c4e8d9-1766473631173.png",
      imageAlt: 'Toyota Innova Crysta luxury MPV in silver color with premium features'
    }],

    local: [
    {
      id: 1,
      name: 'Maruti Dzire',
      seats: 4,
      luggage: 3,
      price: 1800,
      image: "https://images.unsplash.com/photo-1732812606620-76b62e4f263e",
      imageAlt: 'White Maruti Dzire sedan car with sleek design parked on city street'
    },
    {
      id: 2,
      name: 'Brezza',
      seats: 4,
      luggage: 4,
      price: 2200,
      image: "https://images.unsplash.com/photo-1642345810417-eecf7dda339b",
      imageAlt: 'Maruti Brezza compact SUV in urban setting with modern design'
    },
    {
      id: 3,
      name: 'Maruti Ertiga',
      seats: 6,
      luggage: 4,
      price: 2500,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10a91d818-1764720425845.png",
      imageAlt: 'Maruti Ertiga MPV with spacious seating capacity parked outdoors'
    },
    {
      id: 4,
      name: 'Innova Crysta',
      seats: 6,
      luggage: 6,
      price: 3000,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_144c4e8d9-1766473631173.png",
      imageAlt: 'Toyota Innova Crysta luxury MPV in silver color with premium features'
    }],

    tour: [
    {
      id: 1,
      name: 'Maruti Dzire',
      seats: 4,
      luggage: 3,
      price: 3500,
      image: "https://images.unsplash.com/photo-1732812606620-76b62e4f263e",
      imageAlt: 'White Maruti Dzire sedan car with sleek design parked on city street'
    },
    {
      id: 2,
      name: 'Brezza',
      seats: 4,
      luggage: 4,
      price: 4200,
      image: "https://images.unsplash.com/photo-1642345810417-eecf7dda339b",
      imageAlt: 'Maruti Brezza compact SUV in urban setting with modern design'
    },
    {
      id: 3,
      name: 'Maruti Ertiga',
      seats: 6,
      luggage: 4,
      price: 4800,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10a91d818-1764720425845.png",
      imageAlt: 'Maruti Ertiga MPV with spacious seating capacity parked outdoors'
    },
    {
      id: 4,
      name: 'Kia Carens',
      seats: 6,
      luggage: 5,
      price: 5500,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10c28221a-1768075340455.png",
      imageAlt: 'Kia Carens premium MPV with modern styling and comfortable interiors'
    },
    {
      id: 5,
      name: 'Innova Crysta',
      seats: 6,
      luggage: 6,
      price: 6200,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_144c4e8d9-1766473631173.png",
      imageAlt: 'Toyota Innova Crysta luxury MPV in silver color with premium features'
    }],

    roundtrip: [
    {
      id: 1,
      name: 'Maruti Dzire',
      seats: 4,
      luggage: 3,
      price: 5200,
      image: "https://images.unsplash.com/photo-1732812606620-76b62e4f263e",
      imageAlt: 'White Maruti Dzire sedan car with sleek design parked on city street'
    },
    {
      id: 2,
      name: 'Brezza',
      seats: 4,
      luggage: 4,
      price: 6100,
      image: "https://images.unsplash.com/photo-1642345810417-eecf7dda339b",
      imageAlt: 'Maruti Brezza compact SUV in urban setting with modern design'
    },
    {
      id: 3,
      name: 'Maruti Ertiga',
      seats: 6,
      luggage: 4,
      price: 6800,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10a91d818-1764720425845.png",
      imageAlt: 'Maruti Ertiga MPV with spacious seating capacity parked outdoors'
    },
    {
      id: 4,
      name: 'Kia Carens',
      seats: 6,
      luggage: 5,
      price: 7900,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_10c28221a-1768075340455.png",
      imageAlt: 'Kia Carens premium MPV with modern styling and comfortable interiors'
    },
    {
      id: 5,
      name: 'Innova Crysta',
      seats: 6,
      luggage: 6,
      price: 8800,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_144c4e8d9-1766473631173.png",
      imageAlt: 'Toyota Innova Crysta luxury MPV in silver color with premium features'
    }],

    tempo: [
    {
      id: 1,
      name: 'Tempo Traveller 12 Seater',
      seats: 12,
      luggage: 10,
      price: 8500,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b6efb5fd-1765716730341.png",
      imageAlt: 'White tempo traveller van with multiple windows and spacious design for group travel'
    },
    {
      id: 2,
      name: 'Tempo Traveller 14 Seater',
      seats: 14,
      luggage: 12,
      price: 9500,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_12a006a70-1766848581108.png",
      imageAlt: 'Interior view of tempo traveller showing multiple rows of comfortable push-back seats with headrests'
    },
    {
      id: 3,
      name: 'Tempo Traveller 17 Seater',
      seats: 17,
      luggage: 15,
      price: 10500,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b6efb5fd-1765716730341.png",
      imageAlt: 'Large tempo traveller van with extended seating capacity for large group travel'
    }],

    urbania: [
    {
      id: 1,
      name: 'Force Urbania 13 Seater',
      seats: 13,
      luggage: 8,
      price: 12000,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e968eef3-1767645976455.png",
      imageAlt: 'Luxurious Force Urbania van exterior with premium white finish and chrome accents in front of hotel'
    },
    {
      id: 2,
      name: 'Force Urbania Executive',
      seats: 13,
      luggage: 8,
      price: 14000,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1661ae2ce-1765191981302.png",
      imageAlt: 'Executive interior of Force Urbania showing leather captain seats with armrests and entertainment system'
    },
    {
      id: 3,
      name: 'Force Urbania Luxury',
      seats: 13,
      luggage: 8,
      price: 16000,
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1be0024a8-1767645973805.png",
      imageAlt: 'Premium Force Urbania luxury van with executive seating and modern amenities parked at hotel entrance'
    }]

  };

  const serviceTypeLabels = {
    oneway: 'One Way',
    local: 'Local',
    tour: 'Tour',
    roundtrip: 'Round Trip',
    tempo: 'Tempo Traveller',
    urbania: 'Force Urbania'
  };

  const serviceType = searchData?.serviceType || 'oneway';
  const vehicles = vehiclesByServiceType?.[serviceType] || vehiclesByServiceType?.oneway;
  const serviceLabel = serviceTypeLabels?.[serviceType] || 'One Way';

  const handleSelectCar = (vehicle) => {
    navigate('/car-details', {
      state: {
        route: {
          from: searchData?.from,
          to: searchData?.to,
          date: searchData?.date,
          time: searchData?.time
        },
        vehicle: vehicle,
        serviceType: searchData?.serviceType
      }
    });
  };

  if (!searchData?.from || !searchData?.to) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-gradient-journey text-white py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-2">
                {searchData?.from} to {searchData?.to} {serviceLabel} Taxi Services
              </h1>
            </div>
          </div>
        </div>

        <section className="py-12 md:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:gap-8">
              {vehicles?.map((vehicle) =>
              <CarCard
                key={vehicle?.id}
                vehicle={vehicle}
                onSelect={() => handleSelectCar(vehicle)} />

              )}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>);

};

export default SearchResults;