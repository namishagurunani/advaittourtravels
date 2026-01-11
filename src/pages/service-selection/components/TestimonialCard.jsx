import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-sm">
      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)]?.map((_, index) => (
          <Icon
            key={index}
            name="Star"
            size={16}
            className={index < testimonial?.rating ? 'text-accent fill-accent' : 'text-muted'}
          />
        ))}
      </div>
      <p className="text-sm md:text-base text-foreground mb-4 line-clamp-3">
        "{testimonial?.comment}"
      </p>
      <div className="flex items-center gap-3">
        <Image
          src={testimonial?.avatar}
          alt={testimonial?.avatarAlt}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground">
            {testimonial?.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {testimonial?.route} • {testimonial?.date}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;