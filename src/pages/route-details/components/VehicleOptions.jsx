import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const VehicleOptions = ({ vehicles, onSelectVehicle }) => {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const handleSelectVehicle = (vehicle) => {
    setSelectedVehicle(vehicle?.id);
    onSelectVehicle(vehicle);
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
          Choose Your Vehicle
        </h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Shield" size={16} className="text-primary" />
          <span>All vehicles verified</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {vehicles?.map((vehicle) => (
          <div
            key={vehicle?.id}
            className={`relative bg-card rounded-xl border-2 transition-all duration-200 overflow-hidden ${
              selectedVehicle === vehicle?.id
                ? 'border-primary shadow-lg scale-105'
                : 'border-border hover:border-primary/50 hover:shadow-md'
            }`}
          >
            {vehicle?.popular && (
              <div className="absolute top-3 right-3 z-10 px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
                Most Popular
              </div>
            )}
            
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <Image
                src={vehicle?.image}
                alt={vehicle?.imageAlt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            
            <div className="p-4 md:p-6 space-y-4">
              <div>
                <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-1">
                  {vehicle?.name}
                </h3>
                <p className="text-sm text-muted-foreground">{vehicle?.type}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span className="text-sm text-foreground">{vehicle?.capacity} Seats</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Briefcase" size={16} className="text-primary" />
                  <span className="text-sm text-foreground">{vehicle?.luggage} Bags</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {vehicle?.features?.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 px-2 py-1 bg-muted rounded-md"
                  >
                    <Icon name="Check" size={12} className="text-primary" />
                    <span className="text-xs text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Starting from</p>
                    <p className="text-2xl md:text-3xl font-bold text-foreground">
                      ₹{vehicle?.price?.toLocaleString('en-IN')}
                    </p>
                  </div>
                  {vehicle?.discount && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground line-through">
                        ₹{vehicle?.originalPrice?.toLocaleString('en-IN')}
                      </p>
                      <p className="text-sm font-semibold text-success">
                        Save {vehicle?.discount}%
                      </p>
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => handleSelectVehicle(vehicle)}
                  className={`w-full py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    selectedVehicle === vehicle?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  {selectedVehicle === vehicle?.id ? 'Selected' : 'Select Vehicle'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VehicleOptions;