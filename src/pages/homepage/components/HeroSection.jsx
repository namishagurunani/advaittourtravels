import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import DatePicker from '../../../components/ui/DatePicker';
import TimePicker from '../../../components/ui/TimePicker';

import oneWayCityOptions from '../../../data/oneWayCityOptions';

const HeroSection = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState('ONE WAY');
  const [formData, setFormData] = useState({
    city: '',
    from: '',
    to: '',
    pickupDate: '',
    returnDate: '',
    time: ''
  });
  const [errors, setErrors] = useState({});
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [fromSearchTerm, setFromSearchTerm] = useState('');
  const [toSearchTerm, setToSearchTerm] = useState('');
  const [citySearchTerm, setCitySearchTerm] = useState('');
  const [showPickupDatePicker, setShowPickupDatePicker] = useState(false);
  const [showReturnDatePicker, setShowReturnDatePicker] = useState(false);
  const [showPickupTimePicker, setShowPickupTimePicker] = useState(false);
  const fromDropdownRef = useRef(null);
  const toDropdownRef = useRef(null);
  const cityDropdownRef = useRef(null);
  const fromInputRef = useRef(null);
  const toInputRef = useRef(null);
  const cityInputRef = useRef(null);

  const serviceTypes = [
    { name: 'ONE WAY', icon: 'ArrowRight', color: 'from-blue-500 to-blue-600' },
    { name: 'LOCAL', icon: 'MapPin', color: 'from-purple-500 to-purple-600' },
    { name: 'TOUR', icon: 'Compass', color: 'from-green-500 to-green-600' },
    { name: 'ROUND TRIP', icon: 'RotateCw', color: 'from-orange-500 to-orange-600' },
    { name: 'TEMPO TRAVELLER', icon: 'Truck', color: 'from-red-500 to-red-600' },
    { name: 'FORCE URBANIA', icon: 'Car', color: 'from-indigo-500 to-indigo-600' }
  ];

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

    if (selectedService === 'LOCAL') {
      if (!formData?.city?.trim()) newErrors.city = 'Please select a city';
      if (!formData?.pickupDate?.trim()) newErrors.pickupDate = 'Please select a date';
      if (!formData?.time?.trim()) newErrors.time = 'Please select a time';
    } else if (selectedService === 'ROUND TRIP') {
      if (!formData?.from?.trim()) newErrors.from = 'Please select a city';
      if (!formData?.to?.trim()) newErrors.to = 'Please select a destination';
      if (formData?.from === formData?.to && formData?.from) newErrors.to = 'From and To cities must be different';
      if (!formData?.pickupDate?.trim()) newErrors.pickupDate = 'Please select a pickup date';
      if (!formData?.returnDate?.trim()) newErrors.returnDate = 'Please select a return date';
      if (!formData?.time?.trim()) newErrors.time = 'Please select a time';
    } else {
      // ONE WAY, TOUR, TEMPO TRAVELLER, FORCE URBANIA
      if (!formData?.from?.trim()) newErrors.from = 'Please select a city';
      if (!formData?.to?.trim()) newErrors.to = 'Please select a destination';
      if (formData?.from === formData?.to && formData?.from) newErrors.to = 'From and To cities must be different';
      if (!formData?.pickupDate?.trim()) newErrors.pickupDate = 'Please select a date';
      if (!formData?.time?.trim()) newErrors.time = 'Please select a time';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Navigate to search results with service type
    if (selectedService === 'LOCAL') {
      navigate('/local-cab-city', {
        state: {
          city: formData?.city,
          date: formData?.pickupDate,
          time: formData?.time,
          serviceType: selectedService
        }
      });
    } else if (selectedService === 'ROUND TRIP') {
      const fromCity = formData?.from?.toLowerCase()?.replace(/\s+/g, '-');
      const toCity = formData?.to?.toLowerCase()?.replace(/\s+/g, '-');
      navigate('/search-results', {
        state: {
          from: formData?.from,
          to: formData?.to,
          pickupDate: formData?.pickupDate,
          returnDate: formData?.returnDate,
          time: formData?.time,
          fromCity,
          toCity,
          serviceType: selectedService
        }
      });
    } else if (selectedService === 'TOUR') {
      const fromCity = formData?.from?.toLowerCase()?.replace(/\s+/g, '-');
      const toCity = formData?.to?.toLowerCase()?.replace(/\s+/g, '-');
      navigate('/tour-package-booking', {
        state: {
          from: formData?.from,
          to: formData?.to,
          date: formData?.pickupDate,
          time: formData?.time,
          fromCity,
          toCity,
          serviceType: selectedService
        }
      });
    } else if (selectedService === 'TEMPO TRAVELLER') {
      const fromCity = formData?.from?.toLowerCase()?.replace(/\s+/g, '-');
      const toCity = formData?.to?.toLowerCase()?.replace(/\s+/g, '-');
      navigate('/tempo-traveller-booking', {
        state: {
          from: formData?.from,
          to: formData?.to,
          date: formData?.pickupDate,
          time: formData?.time,
          fromCity,
          toCity,
          serviceType: selectedService
        }
      });
    } else if (selectedService === 'FORCE URBANIA') {
      const fromCity = formData?.from?.toLowerCase()?.replace(/\s+/g, '-');
      const toCity = formData?.to?.toLowerCase()?.replace(/\s+/g, '-');
      navigate('/force-urbania-route-booking', {
        state: {
          from: formData?.from,
          to: formData?.to,
          date: formData?.pickupDate,
          time: formData?.time,
          fromCity,
          toCity,
          serviceType: selectedService
        }
      });
    } else {
      // ONE WAY - default
      const fromCity = formData?.from?.toLowerCase()?.replace(/\s+/g, '-');
      const toCity = formData?.to?.toLowerCase()?.replace(/\s+/g, '-');
      navigate('/search-results', {
        state: {
          from: formData?.from,
          to: formData?.to,
          date: formData?.pickupDate,
          time: formData?.time,
          fromCity,
          toCity,
          serviceType: selectedService
        }
      });
    }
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
      if (cityDropdownRef?.current && !cityDropdownRef?.current?.contains(event?.target)) {
        setShowCityDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    // Reset form when service type changes
    setFormData({
      city: '',
      from: '',
      to: '',
      pickupDate: '',
      returnDate: '',
      time: ''
    });
    setErrors({});
    setFromSearchTerm('');
    setToSearchTerm('');
    setCitySearchTerm('');
  }, [selectedService]);

  return (
    <section className="relative min-h-screen sm:min-h-auto py-4 sm:py-6 md:py-8 lg:py-10 flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-orange-500">
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-2.5 sm:px-4 py-2 sm:py-6 md:py-8 lg:py-10">
        {/* Service Type Buttons */}
        <div className="max-w-7xl mx-auto mb-4 sm:mb-6 md:mb-8 px-2 sm:px-0">
          <div className="flex gap-2 justify-start sm:justify-center overflow-x-auto pb-2">
            {serviceTypes.map((service) => (
              <button
                key={service.name}
                onClick={() => setSelectedService(service.name)}
                className={`px-3 sm:px-6 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 transform hover:scale-105 active:scale-95 flex-shrink-0 ${
                  selectedService === service.name
                    ? 'bg-gradient-to-r ' + service.color + ' text-white shadow-lg'
                    : 'bg-white/90 text-gray-800 hover:bg-white shadow-md'
                }`}
              >
                {service.name}
              </button>
            ))}
          </div>
        </div>

        {/* Modern Search Design - Dynamic based on service type */}
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          {/* ONE WAY, TOUR, TEMPO TRAVELLER, FORCE URBANIA - 4 fields */}
          {['ONE WAY', 'TOUR', 'TEMPO TRAVELLER', 'FORCE URBANIA'].includes(selectedService) && (
            <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-white/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-3 md:gap-2 lg:gap-2">
                {/* From City Card */}
                <div className="relative" ref={fromDropdownRef}>
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    PICKUP CITY
                  </label>
                  <input
                    ref={fromInputRef}
                    type="text"
                    value={fromSearchTerm}
                    onChange={(e) => handleFromCityInput(e?.target?.value)}
                    onFocus={() => setShowFromDropdown(true)}
                    placeholder="FROM"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.from ? 'border-red-400 text-red-600 placeholder-red-300' : 'border-gray-300 focus:border-teal-500 text-gray-900'}`}
                    autoComplete="off"
                  />
                  {errors?.from && <p className="text-red-500 text-xs mt-1">✗ {errors?.from}</p>}
                  {showFromDropdown && filteredFromCities?.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-48 overflow-y-auto left-0 right-0">
                      {filteredFromCities?.map((city, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            handleInputChange('from', city);
                            setFromSearchTerm(city);
                            setShowFromDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 transition-colors border-b last:border-b-0 hover:text-teal-700 hover:font-medium text-gray-800"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* To City Card */}
                <div className="relative" ref={toDropdownRef}>
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    DROP-OFF CITY
                  </label>
                  <input
                    ref={toInputRef}
                    type="text"
                    value={toSearchTerm}
                    onChange={(e) => handleToCityInput(e?.target?.value)}
                    onFocus={() => setShowToDropdown(true)}
                    placeholder="TO"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.to ? 'border-red-400 text-red-600 placeholder-red-300' : 'border-gray-300 focus:border-orange-500 text-gray-900'}`}
                    autoComplete="off"
                  />
                  {errors?.to && <p className="text-red-500 text-xs mt-1">✗ {errors?.to}</p>}
                  {showToDropdown && filteredToCities?.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-48 overflow-y-auto left-0 right-0">
                      {filteredToCities?.map((city, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            handleInputChange('to', city);
                            setToSearchTerm(city);
                            setShowToDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 transition-colors border-b last:border-b-0 hover:text-orange-700 hover:font-medium text-gray-800"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pickup Date Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    DATE
                  </label>
                  <input
                    type="text"
                    value={formData?.pickupDate}
                    onClick={() => setShowPickupDatePicker(true)}
                    readOnly
                    placeholder="17th January 2026"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.pickupDate ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-purple-500 text-gray-900'}`}
                  />
                  {errors?.pickupDate && <p className="text-red-500 text-xs mt-1">✗ {errors?.pickupDate}</p>}
                  {showPickupDatePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0">
                      <DatePicker
                        isOpen={showPickupDatePicker}
                        onSelect={(date) => {
                          handleInputChange('pickupDate', date);
                          setShowPickupDatePicker(false);
                        }}
                        onClose={() => setShowPickupDatePicker(false)}
                      />
                    </div>
                  )}
                </div>

                {/* Time Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    TIME
                  </label>
                  <input
                    type="text"
                    value={formData?.time}
                    onClick={() => setShowPickupTimePicker(true)}
                    readOnly
                    placeholder="12:22"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.time ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-blue-500 text-gray-900'}`}
                  />
                  {errors?.time && <p className="text-red-500 text-xs mt-1">✗ {errors?.time}</p>}
                  {showPickupTimePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0 max-w-xs">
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

              {/* Search Button for mobile/tablet */}
              <div className="mt-3 sm:mt-4 lg:hidden">
                <Button
                  onClick={handleSearch}
                  className="w-full px-6 py-3 text-sm font-bold bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Search {selectedService} Trip
                </Button>
              </div>

              {/* Search Button for desktop - absolute positioned */}
              <div className="hidden lg:block absolute right-4 bottom-4 md:right-6 md:bottom-6">
                <Button
                  onClick={handleSearch}
                  className="px-8 md:px-12 py-3 md:py-4 text-sm md:text-base font-bold bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                >
                  Search {selectedService} Trip
                </Button>
              </div>
            </div>
          )}

          {/* LOCAL - 3 fields */}
          {selectedService === 'LOCAL' && (
            <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-white/20">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3 md:gap-2 lg:gap-2">
                {/* City Card */}
                <div className="relative" ref={cityDropdownRef}>
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    CHOOSE CITY
                  </label>
                  <input
                    ref={cityInputRef}
                    type="text"
                    value={citySearchTerm}
                    onChange={(e) => {
                      setCitySearchTerm(e?.target?.value);
                      setShowCityDropdown(true);
                    }}
                    onFocus={() => setShowCityDropdown(true)}
                    placeholder="CITY"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.city ? 'border-red-400 text-red-600 placeholder-red-300' : 'border-gray-300 focus:border-purple-500 text-gray-900'}`}
                    autoComplete="off"
                  />
                  {errors?.city && <p className="text-red-500 text-xs mt-1">✗ {errors?.city}</p>}
                  {showCityDropdown && getCitiesForSearch()?.filter(city => city?.toLowerCase()?.includes(citySearchTerm?.toLowerCase()))?.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-48 overflow-y-auto left-0 right-0">
                      {getCitiesForSearch()?.filter(city => city?.toLowerCase()?.includes(citySearchTerm?.toLowerCase()))?.map((city, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            handleInputChange('city', city);
                            setCitySearchTerm(city);
                            setShowCityDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-purple-50 transition-colors border-b last:border-b-0 hover:text-purple-700 hover:font-medium text-gray-800"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pickup Date Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    PICKUP
                  </label>
                  <input
                    type="text"
                    value={formData?.pickupDate}
                    onClick={() => setShowPickupDatePicker(true)}
                    readOnly
                    placeholder="17th January 2026"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.pickupDate ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-orange-500 text-gray-900'}`}
                  />
                  {errors?.pickupDate && <p className="text-red-500 text-xs mt-1">✗ {errors?.pickupDate}</p>}
                  {showPickupDatePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0">
                      <DatePicker
                        isOpen={showPickupDatePicker}
                        onSelect={(date) => {
                          handleInputChange('pickupDate', date);
                          setShowPickupDatePicker(false);
                        }}
                        onClose={() => setShowPickupDatePicker(false)}
                      />
                    </div>
                  )}
                </div>

                {/* Time Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    TIME
                  </label>
                  <input
                    type="text"
                    value={formData?.time}
                    onClick={() => setShowPickupTimePicker(true)}
                    readOnly
                    placeholder="12:22"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.time ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-blue-500 text-gray-900'}`}
                  />
                  {errors?.time && <p className="text-red-500 text-xs mt-1">✗ {errors?.time}</p>}
                  {showPickupTimePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0 max-w-xs">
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

                {/* Search Button for desktop - grid integrated */}
                <div className="hidden lg:flex items-end">
                  <Button
                    onClick={handleSearch}
                    className="w-full px-4 py-2.5 text-sm font-bold bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    Search {selectedService}
                  </Button>
                </div>
              </div>

              {/* Search Button for mobile/tablet */}
              <div className="mt-3 sm:mt-4 lg:hidden">
                <Button
                  onClick={handleSearch}
                  className="w-full px-6 py-3 text-sm font-bold bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Search {selectedService} Trip
                </Button>
              </div>
            </div>
          )}

          {/* ROUND TRIP - 5 fields */}
          {selectedService === 'ROUND TRIP' && (
            <div className="bg-white/95 backdrop-blur-lg rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg border border-white/20">
              <div className="grid grid-cols-1 sm:grid-cols-5 lg:grid-cols-5 gap-3 sm:gap-3 md:gap-2 lg:gap-2">
                {/* From City Card */}
                <div className="relative" ref={fromDropdownRef}>
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    FROM CITY
                  </label>
                  <input
                    ref={fromInputRef}
                    type="text"
                    value={fromSearchTerm}
                    onChange={(e) => handleFromCityInput(e?.target?.value)}
                    onFocus={() => setShowFromDropdown(true)}
                    placeholder="FROM CITY"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.from ? 'border-red-400 text-red-600 placeholder-red-300' : 'border-gray-300 focus:border-teal-500 text-gray-900'}`}
                    autoComplete="off"
                  />
                  {errors?.from && <p className="text-red-500 text-xs mt-1">✗ {errors?.from}</p>}
                  {showFromDropdown && filteredFromCities?.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-48 overflow-y-auto left-0 right-0">
                      {filteredFromCities?.map((city, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            handleInputChange('from', city);
                            setFromSearchTerm(city);
                            setShowFromDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-teal-50 transition-colors border-b last:border-b-0 hover:text-teal-700 hover:font-medium text-gray-800"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* To City Card */}
                <div className="relative" ref={toDropdownRef}>
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    TO CITY
                  </label>
                  <input
                    ref={toInputRef}
                    type="text"
                    value={toSearchTerm}
                    onChange={(e) => handleToCityInput(e?.target?.value)}
                    onFocus={() => setShowToDropdown(true)}
                    placeholder="TO CITY"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent focus:outline-none transition-colors ${errors?.to ? 'border-red-400 text-red-600 placeholder-red-300' : 'border-gray-300 focus:border-orange-500 text-gray-900'}`}
                    autoComplete="off"
                  />
                  {errors?.to && <p className="text-red-500 text-xs mt-1">✗ {errors?.to}</p>}
                  {showToDropdown && filteredToCities?.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-2xl max-h-48 overflow-y-auto left-0 right-0">
                      {filteredToCities?.map((city, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            handleInputChange('to', city);
                            setToSearchTerm(city);
                            setShowToDropdown(false);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-orange-50 transition-colors border-b last:border-b-0 hover:text-orange-700 hover:font-medium text-gray-800"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pickup Date Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    PICKUP
                  </label>
                  <input
                    type="text"
                    value={formData?.pickupDate}
                    onClick={() => setShowPickupDatePicker(true)}
                    readOnly
                    placeholder="17th January 2026"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.pickupDate ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-green-500 text-gray-900'}`}
                  />
                  {errors?.pickupDate && <p className="text-red-500 text-xs mt-1">✗ {errors?.pickupDate}</p>}
                  {showPickupDatePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0">
                      <DatePicker
                        isOpen={showPickupDatePicker}
                        onSelect={(date) => {
                          handleInputChange('pickupDate', date);
                          setShowPickupDatePicker(false);
                        }}
                        onClose={() => setShowPickupDatePicker(false)}
                      />
                    </div>
                  )}
                </div>

                {/* Return Date Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    RETURN
                  </label>
                  <input
                    type="text"
                    value={formData?.returnDate}
                    onClick={() => setShowReturnDatePicker(true)}
                    readOnly
                    placeholder="Choose Date"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.returnDate ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-pink-500 text-gray-900'}`}
                  />
                  {errors?.returnDate && <p className="text-red-500 text-xs mt-1">✗ {errors?.returnDate}</p>}
                  {showReturnDatePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0">
                      <DatePicker
                        isOpen={showReturnDatePicker}
                        onSelect={(date) => {
                          handleInputChange('returnDate', date);
                          setShowReturnDatePicker(false);
                        }}
                        onClose={() => setShowReturnDatePicker(false)}
                      />
                    </div>
                  )}
                </div>

                {/* Time Card */}
                <div className="relative">
                  <label className="block text-xs sm:text-xs md:text-sm font-bold text-gray-600 mb-1.5">
                    TIME
                  </label>
                  <input
                    type="text"
                    value={formData?.time}
                    onClick={() => setShowPickupTimePicker(true)}
                    readOnly
                    placeholder="12:22"
                    className={`w-full px-3 sm:px-3 py-2.5 sm:py-3 text-sm sm:text-base font-bold border-b-2 bg-transparent cursor-pointer focus:outline-none transition-colors ${errors?.time ? 'border-red-400 text-red-600' : 'border-gray-300 focus:border-blue-500 text-gray-900'}`}
                  />
                  {errors?.time && <p className="text-red-500 text-xs mt-1">✗ {errors?.time}</p>}
                  {showPickupTimePicker && (
                    <div className="absolute z-50 mt-1 left-0 right-0 max-w-xs">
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

                {/* Search Button for desktop - grid integrated */}
                <div className="hidden lg:flex items-end">
                  <Button
                    onClick={handleSearch}
                    className="w-full px-4 py-2.5 text-sm font-bold bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
                  >
                    Search {selectedService}
                  </Button>
                </div>
              </div>

              {/* Search Button for mobile/tablet */}
              <div className="mt-3 sm:mt-4 lg:hidden">
                <Button
                  onClick={handleSearch}
                  className="w-full px-6 py-3 text-sm font-bold bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Search {selectedService} Trip
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;