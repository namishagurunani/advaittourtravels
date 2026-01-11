import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustIndicators = () => {
  const certifications = [
  {
    icon: 'Shield',
    title: 'ISO 9001:2015 Certified',
    description: 'Quality management system certified for excellence in service delivery'
  },
  {
    icon: 'Award',
    title: 'Government Approved',
    description: 'Licensed and registered with Regional Transport Authority'
  },
  {
    icon: 'Users',
    title: 'Verified Drivers',
    description: 'All drivers undergo background checks and professional training'
  },
  {
    icon: 'Clock',
    title: '24/7 Support',
    description: 'Round-the-clock customer assistance for your peace of mind'
  }];


  const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    location: 'Amritsar',
    rating: 5,
    comment: 'Excellent service! The driver was punctual, professional, and the vehicle was spotlessly clean. Made our family trip to Manali memorable.',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_162f7d819-1763295612623.png",
    avatarAlt: 'Professional headshot of Indian man with short black hair wearing blue shirt and warm smile',
    date: '15 Dec 2025'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    location: 'Chandigarh',
    rating: 5,
    comment: 'Booked for a corporate event. The tempo traveller was luxurious and the driver knew all the best routes. Highly recommended for group travel.',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_129e71e71-1763293897486.png",
    avatarAlt: 'Professional headshot of Indian woman with long black hair in traditional attire with confident expression',
    date: '10 Dec 2025'
  },
  {
    id: 3,
    name: 'Harpreet Singh',
    location: 'Ludhiana',
    rating: 5,
    comment: 'Used their service for pilgrimage to Haridwar. The driver was respectful of our religious sentiments and made appropriate stops. Very satisfied.',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f39d6cda-1763295757879.png",
    avatarAlt: 'Professional headshot of Sikh man with turban and beard wearing formal white kurta with peaceful expression',
    date: '5 Dec 2025'
  }];


  const stats = [
  { icon: 'Users', value: '50,000+', label: 'Happy Customers' },
  { icon: 'Car', value: '200+', label: 'Fleet Vehicles' },
  { icon: 'MapPin', value: '100+', label: 'Cities Covered' },
  { icon: 'Star', value: '4.8/5', label: 'Average Rating' }];


  return (
    <section className="py-12 md:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="ShieldCheck" size={20} className="text-primary" />
            <span className="text-sm font-medium text-primary">Trusted by Thousands</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
            Why Choose Advait Tour and Travels?
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Your safety and comfort are our top priorities. We maintain the highest standards in service delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16 lg:mb-20">
          {certifications?.map((cert, index) =>
          <div
            key={index}
            className="bg-card rounded-2xl p-6 md:p-8 text-center hover:shadow-lg transition-all duration-300 card-hover">

              <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6">
                <Icon name={cert?.icon} size={32} className="text-primary" />
              </div>
              <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-2 md:mb-3">
                {cert?.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {cert?.description}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16 lg:mb-20">
          {stats?.map((stat, index) =>
          <div
            key={index}
            className="bg-card rounded-xl p-4 md:p-6 text-center">

              <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Icon name={stat?.icon} size={24} className="text-accent" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1 md:mb-2">
                {stat?.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {stat?.label}
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xl md:text-2xl lg:text-3xl font-heading font-bold text-foreground text-center mb-8 md:mb-10 lg:mb-12">
            What Our Customers Say
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials?.map((testimonial) =>
            <div
              key={testimonial?.id}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 card-hover">

                <div className="flex items-center gap-4 mb-4 md:mb-6">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                    src={testimonial?.avatar}
                    alt={testimonial?.avatarAlt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground text-sm md:text-base truncate">
                      {testimonial?.name}
                    </h4>
                    <p className="text-xs md:text-sm text-muted-foreground truncate">
                      {testimonial?.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {Array.from({ length: testimonial?.rating })?.map((_, i) =>
                  <Icon key={i} name="Star" size={16} className="text-accent fill-accent" />
                  )}
                  </div>
                </div>
                
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {testimonial?.comment}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">{testimonial?.date}</span>
                  <Icon name="CheckCircle" size={18} className="text-primary" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default TrustIndicators;