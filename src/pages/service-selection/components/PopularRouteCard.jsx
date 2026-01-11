import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PopularRouteCard = ({ route, onBookRoute }) => {
  return (
    <div className="bg-card rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="MapPin" size={16} className="text-saffron flex-shrink-0" />
            <p className="text-sm md:text-base font-semibold text-foreground">
              {route?.from}
            </p>
          </div>
          <div className="flex items-center gap-2 pl-6">
            <Icon name="ArrowRight" size={14} className="text-muted-foreground" />
            <p className="text-sm md:text-base font-semibold text-foreground">
              {route?.to}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg md:text-xl font-bold text-primary whitespace-nowrap">
            ₹{route?.price}
          </p>
          <p className="text-xs text-muted-foreground">
            {route?.duration}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
        <div className="flex items-center gap-1">
          <Icon name="Navigation" size={12} />
          <span>{route?.distance}</span>
        </div>
        <div className="flex items-center gap-1">
          <Icon name="Users" size={12} />
          <span>{route?.bookings} bookings</span>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        iconName="Calendar"
        iconPosition="left"
        onClick={() => onBookRoute(route)}
        fullWidth
      >
        Book This Route
      </Button>
    </div>
  );
};

export default PopularRouteCard;