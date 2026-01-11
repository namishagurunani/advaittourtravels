import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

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
    <section className="py-12 md:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="Car" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary">Premium Fleet</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Our Travel Services
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our wide range of transportation solutions designed for every travel need
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {services?.map((service) =>
          <div
            key={service?.id}
            className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 card-hover group">

              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-full overflow-hidden">
                  <Image
                  src={service?.image}
                  alt={service?.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                  {service?.popular &&
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Icon name="TrendingUp" size={14} />
                      Popular
                    </div>
                }
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-6 md:p-8 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon name={service?.icon} size={24} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl font-heading font-bold text-foreground">
                          {service?.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Starting {service?.startingPrice}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6 leading-relaxed line-clamp-2">
                    {service?.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-6 flex-grow">
                    {service?.features?.map((feature, index) =>
                  <div
                    key={index}
                    className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">

                        <Icon name="Check" size={16} className="text-primary flex-shrink-0" />
                        <span className="truncate">{feature}</span>
                      </div>
                  )}
                  </div>

                  <Button
                  variant="default"
                  size="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={() => handleServiceClick(service?.id)}
                  fullWidth
                  className="bg-action hover:bg-action/90">

                    View Details
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 md:mt-16 bg-gradient-journey rounded-2xl p-8 md:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
              Need a Custom Package?
            </h3>
            <p className="text-base md:text-lg text-white/90 mb-6 md:mb-8">
              Contact our travel experts for personalized itineraries and special group rates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                onClick={() => window.open('tel:7998666660', '_self')}
                className="bg-white text-primary hover:bg-white/90">

                Call 7998666660
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="MessageCircle"
                iconPosition="left"
                onClick={() => window.open('https://wa.me/917998666660', '_blank')}
                className="border-white text-white hover:bg-white/10 whatsapp-pulse">

                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default ServicesOverview;