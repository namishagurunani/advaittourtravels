import React from 'react';
import Icon from '../../../components/AppIcon';

const ServiceFeatures = ({ features }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {features?.map((feature, index) => (
        <div
          key={index}
          className="bg-card rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={20} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm md:text-base font-semibold text-foreground mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                {feature?.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ServiceFeatures;