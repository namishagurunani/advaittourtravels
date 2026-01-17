import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import DatePicker from '../../../components/ui/DatePicker';
import TimePicker from '../../../components/ui/TimePicker';

import oneWayCityOptions from '../../../data/oneWayCityOptions';

const HeroSection = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    date: '',
    time: ''
  });
  const [errors, setErrors] = useState({});
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [fromSearchTerm, setFromSearchTerm] = useState('');
  const [toSearchTerm, setToSearchTerm] = useState('');
  const [showPickupDatePicker, setShowPickupDatePicker] = useState(false);
  const [showPickupTimePicker, setShowPickupTimePicker] = useState(false);
  const fromDropdownRef = useRef(null);
  const toDropdownRef = useRef(null);
  const fromInputRef = useRef(null);
  const toInputRef = useRef(null);

  const getCitiesForSearch = () => {
    return oneWayCityOptions || [];
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const handleFromCityInput = (value) => {
    setFromSearchTerm(value);
    // Only set formData.from if it's a selection from dropdown, not during typing
    if (value !== formData?.from) {
      setFormData(prev => ({ ...prev, from: '' }));
    }
    setShowFromDropdown(true);
  };

  const handleToCityInput = (value) => {
    setToSearchTerm(value);
    // Only set formData.to if it's a selection from dropdown, not during typing
    if (value !== formData?.to) {
      setFormData(prev => ({ ...prev, to: '' }));
    }
    setShowToDropdown(true);
  };

  const handleSearch = () => {
    const newErrors = {};
    
    if (!formData?.from?.trim()) newErrors.from = 'Please select a city';
    if (!formData?.to?.trim()) newErrors.to = 'Please select a destination';
    if (!formData?.date?.trim()) newErrors.date = 'Please select a date';
    if (!formData?.time?.trim()) newErrors.time = 'Please select a time';
    if (formData?.from === formData?.to && formData?.from) newErrors.to = 'From and To cities must be different';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Navigate to new search results page with accurate pricing
    const fromCity = formData?.from?.toLowerCase()?.replace(/\s+/g, '-');
    const toCity = formData?.to?.toLowerCase()?.replace(/\s+/g, '-');
    
    navigate('/search-results', {
      state: {
        from: formData?.from,
        to: formData?.to,
        date: formData?.date,
        time: formData?.time,
        fromCity,
        toCity
      }
    });
  };

  const filteredFromCities = getCitiesForSearch()?.filter(city =>
    city?.toLowerCase()?.includes(fromSearchTerm?.toLowerCase())
  );

  const filteredToCities = getCitiesForSearch()?.filter(city =>
    city?.toLowerCase()?.includes(toSearchTerm?.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (fromDropdownRef?.current && !fromDropdownRef?.current?.contains(event?.target)) {
        setShowFromDropdown(false);
      }
      if (toDropdownRef?.current && !toDropdownRef?.current?.contains(event?.target)) {
        setShowToDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section className="relative min-h-screen sm:min-h-[550px] md:min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden py-6 sm:py-8">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-orange-500">
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-2.5 sm:px-4 py-4 sm:py-8 md:py-12">
        {/* Main Title */}
        <div className="max-w-3xl mx-auto text-center mb-4 sm:mb-6 md:mb-8">
          <h1 className="text-xl sm:text-4xl md:text-6xl font-black text-white mb-1.5 sm:mb-3 leading-tight">
            Book Your Perfect Ride
          </h1>
          <p className="text-xs sm:text-base md:text-lg text-white/90 hidden sm:block">Fast, Reliable, and Affordable Taxi Services</p>
        </div>

        {/* Modern Search Design - Horizontal Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {/* From City Card */}
            <div className="relative" ref={fromDropdownRef}>
              <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/20">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="bg-teal-100 rounded-lg p-1.5 sm:p-2.5">
                    <Icon name="MapPin" className="text-teal-600" size={16} />
                  </div>
                  <label className="text-xs sm:text-sm font-bold text-gray-800">
                    From <span className="text-red-500">*</span>
                  </label>
                </div>
                <input
                  ref={fromInputRef}
                  type="text"
                  value={fromSearchTerm}
                  onChange={(e) => handleFromCityInput(e?.target?.value)}
                  onFocus={() => setShowFromDropdown(true)}
                  placeholder="Pickup city"
                  className={`w-full px-0 py-1.5 sm:py-2 text-xs sm:text-base font-medium border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.from ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-teal-500'}`}
                  autoComplete="off"
                />
                {errors?.from && <p className="text-red-500 text-xs mt-2">✗ {errors?.from}</p>}
                {showFromDropdown && filteredFromCities?.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl max-h-60 overflow-y-auto left-0 right-0">
                    {filteredFromCities?.map((city, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          handleInputChange('from', city);
                          setFromSearchTerm(city);
                          setShowFromDropdown(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm hover:bg-teal-50 transition-colors border-b last:border-b-0 hover:text-teal-700 hover:font-medium"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* To City Card */}
            <div className="relative" ref={toDropdownRef}>
              <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/20">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="bg-orange-100 rounded-lg p-1.5 sm:p-2.5">
                    <Icon name="MapPin" className="text-orange-600" size={16} />
                  </div>
                  <label className="text-xs sm:text-sm font-bold text-gray-800">
                    To <span className="text-red-500">*</span>
                  </label>
                </div>
                <input
                  ref={toInputRef}
                  type="text"
                  value={toSearchTerm}
                  onChange={(e) => handleToCityInput(e?.target?.value)}
                  onFocus={() => setShowToDropdown(true)}
                  placeholder="Destination"
                  className={`w-full px-0 py-1.5 sm:py-2 text-xs sm:text-base font-medium border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.to ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-orange-500'}`}
                  autoComplete="off"
                />
                {errors?.to && <p className="text-red-500 text-xs mt-2">✗ {errors?.to}</p>}
                {showToDropdown && filteredToCities?.length > 0 && (
                  <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl max-h-60 overflow-y-auto left-0 right-0">
                    {filteredToCities?.map((city, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          handleInputChange('to', city);
                          setToSearchTerm(city);
                          setShowToDropdown(false);
                        }}
                        className="w-full text-left px-4 py-3 text-sm hover:bg-orange-50 transition-colors border-b last:border-b-0 hover:text-orange-700 hover:font-medium"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Date Card */}
            <div className="relative">
              <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/20">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="bg-purple-100 rounded-lg p-1.5 sm:p-2.5">
                    <Icon name="Calendar" className="text-purple-600" size={16} />
                  </div>
                  <label className="text-xs sm:text-sm font-bold text-gray-800">
                    Date <span className="text-red-500">*</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={formData?.date}
                  onClick={() => setShowPickupDatePicker(true)}
                  readOnly
                  placeholder="Select date"
                  className={`w-full px-0 py-1.5 sm:py-2 text-xs sm:text-base font-medium border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.date ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-purple-500'}`}
                />
                {errors?.date && <p className="text-red-500 text-xs mt-2">✗ {errors?.date}</p>}
                {showPickupDatePicker && (
                  <div className="absolute z-50 mt-2 left-0">
                    <DatePicker
                      isOpen={showPickupDatePicker}
                      onSelect={(date) => {
                        handleInputChange('date', date);
                        setShowPickupDatePicker(false);
                      }}
                      onClose={() => setShowPickupDatePicker(false)}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Time Card */}
            <div className="relative">
              <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/20">
                <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <div className="bg-blue-100 rounded-lg p-1.5 sm:p-2.5">
                    <Icon name="Clock" className="text-blue-600" size={16} />
                  </div>
                  <label className="text-xs sm:text-sm font-bold text-gray-800">
                    Time <span className="text-red-500">*</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={formData?.time}
                  onClick={() => setShowPickupTimePicker(true)}
                  readOnly
                  placeholder="Select time"
                  className={`w-full px-0 py-1.5 sm:py-2 text-xs sm:text-base font-medium border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.time ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-blue-500'}`}
                />
                {errors?.time && <p className="text-red-500 text-xs mt-2">✗ {errors?.time}</p>}
                {showPickupTimePicker && (
                  <div className="absolute z-50 mt-2 left-0">
                    <TimePicker
                      isOpen={showPickupTimePicker}
                      onSelect={(time) => {
                        handleInputChange('time', time);
                        setShowPickupTimePicker(false);
                      }}
                      onClose={() => setShowPickupTimePicker(false)}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center mt-3 sm:mt-5">
            <Button
              onClick={handleSearch}
              className="px-6 sm:px-14 py-2.5 sm:py-4 text-xs sm:text-base md:text-lg font-bold bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-600 hover:from-teal-600 hover:via-teal-700 hover:to-cyan-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-1 sm:gap-2 whitespace-nowrap"
            >
              <Icon name="Search" size={20} />
              <span>Search Rides</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;