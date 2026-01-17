import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CarCard = ({ vehicle, onSelect }) => {
  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-orange-400 flex flex-col h-full">
      {/* Car Image Section */}
      <div className="relative w-full h-40 sm:h-44 md:h-48 bg-gradient-to-br from-gray-100 via-gray-50 to-white overflow-hidden">
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-10">
          <span className="inline-block bg-orange-500 text-white text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-lg">
            {vehicle?.type}
          </span>
        </div>
        
        <div className="w-full h-full flex items-center justify-center p-3 sm:p-4 group-hover:scale-110 transition-transform duration-300">
          <Image
            src={vehicle?.image}
            alt={vehicle?.imageAlt}
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </div>
      </div>
      
      {/* Car Details Section */}
      <div className="p-4 sm:p-5 flex flex-col gap-3 sm:gap-4 flex-1">
        {/* Car Name */}
        <div className="text-center">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
            {vehicle?.name}
          </h3>
        </div>
        
        {/* Specifications */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 py-2 sm:py-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-blue-100 rounded-full">
              <Icon name="Users" size={14} className="text-blue-600 sm:w-4 sm:h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500 font-medium">Seats</p>
              <p className="text-xs sm:text-sm font-bold text-gray-900">{vehicle?.seats}</p>
            </div>
          </div>
          
          <div className="w-px h-8 sm:h-10 bg-gray-300"></div>
          
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-green-100 rounded-full">
              <Icon name="Briefcase" size={14} className="text-green-600 sm:w-4 sm:h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-500 font-medium">Bags</p>
              <p className="text-xs sm:text-sm font-bold text-gray-900">{vehicle?.luggage}</p>
            </div>
          </div>
        </div>
        
        {/* Features */}
        {vehicle?.features && vehicle?.features?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
            {vehicle?.features?.slice(0, 3)?.map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-full"
              >
                <Icon name="Check" size={10} className="text-green-600" />
                {feature}
              </span>
            ))}
          </div>
        )}
        
        {/* Divider */}
        <div className="border-t border-gray-200 my-1 sm:my-2"></div>
        
        {/* Price Section */}
        <div className="text-center">
          <p className="text-xs text-gray-500 font-medium mb-1">Starting from</p>
          <div className="flex items-center justify-center gap-1">
            <span className="text-2xl sm:text-3xl font-bold text-orange-600">
              ₹{vehicle?.price?.toLocaleString('en-IN')}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 font-medium">/-</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">All inclusive</p>
        </div>
        
        {/* Select Button */}
        <Button
          onClick={onSelect}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 active:from-orange-700 active:to-orange-800 text-white font-bold py-2.5 sm:py-3 text-sm sm:text-base rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:scale-95 touch-manipulation"
        >
          <span className="flex items-center justify-center gap-2">
            <span>Book Now</span>
            <Icon name="ArrowRight" size={16} />
          </span>
        </Button>
      </div>
    </div>
  );
};

export default CarCard;