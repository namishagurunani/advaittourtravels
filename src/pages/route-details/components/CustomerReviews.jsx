import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CustomerReviews = ({ reviews }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name={index < rating ? 'Star' : 'Star'}
        size={16}
        className={index < rating ? 'text-accent fill-accent' : 'text-muted-foreground'}
      />
    ));
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
          Customer Reviews
        </h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {renderStars(5)}
          </div>
          <span className="text-sm font-semibold text-foreground">4.8 / 5.0</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {reviews?.map((review) => (
          <div
            key={review?.id}
            className="bg-card rounded-xl border border-border p-4 md:p-6 space-y-4 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={review?.avatar}
                  alt={review?.avatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-base md:text-lg font-semibold text-foreground truncate">
                  {review?.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1">
                    {renderStars(review?.rating)}
                  </div>
                  <span className="text-xs text-muted-foreground">{review?.date}</span>
                </div>
              </div>
            </div>
            
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {review?.comment}
            </p>
            
            <div className="flex items-center gap-2 pt-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-xs text-muted-foreground">Verified Booking</span>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center pt-4">
        <button className="px-6 py-3 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200 flex items-center gap-2 mx-auto">
          <span>View All Reviews</span>
          <Icon name="ChevronRight" size={16} />
        </button>
      </div>
    </div>
  );
};

export default CustomerReviews;