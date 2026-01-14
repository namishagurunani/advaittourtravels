import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import TimePicker from '../../../components/ui/TimePicker';
import DatePicker from '../../../components/ui/DatePicker';

const HeroSection = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('oneway');
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    city: '',
    date: '',
    returnDate: '',
    time: ''
  });
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [fromSearchTerm, setFromSearchTerm] = useState('');
  const [toSearchTerm, setToSearchTerm] = useState('');
  const [citySearchTerm, setCitySearchTerm] = useState('');
  const [showPickupDatePicker, setShowPickupDatePicker] = useState(false);
  const [showReturnDatePicker, setShowReturnDatePicker] = useState(false);
  const fromDropdownRef = useRef(null);
  const toDropdownRef = useRef(null);
  const cityDropdownRef = useRef(null);

  const cities = [
    'Abohar', 'Adampur', 'Ahmedgarh', 'Ambala', 'Ambala Railway Station', 'Amloh', 'Amritsar',
    'Amritsar Airport', 'Anandpur Sahib', 'Baba Bakala', 'Baddi', 'Bahadurgarh', 'Balachaur',
    'Banga', 'Banur', 'Barnala', 'Batala', 'Bathinda', 'Beas', 'Bhawanigarh', 'Bir', 'Budhlada',
    'Chamba', 'Chamkaur sahib', 'Chandigarh', 'Chandigarh Airport', 'Chandigarh Railway Station',
    'Chintpurni', 'Dalhousie', 'Dasuya', 'Dehradun', 'Delhi', 'Delhi Airport', 'Delhi Railway Station',
    'Dera Baba Nanak', 'Dera Bassi', 'Dharamkot', 'Dhuri', 'Doraha', 'Faridabad', 'Faridkot',
    'Fatehgarh Sahib', 'Fazilka', 'Firozpur', 'Garhshankar', 'Ghaziabad', 'Gidderbaha', 'Gobindgarh',
    'Golden Temple Amritsar', 'Greater Noida', 'Gurdaspur', 'Gurgaon', 'Gurugram', 'Haldwani',
    'Hamirpur', 'Haridwar', 'Hazrat Nizamuddin Railway Station', 'Hoshiarpur', 'Jagraon', 'Jalandhar',
    'Jammu', 'Jawalamukhi', 'Kaithal', 'Kalka', 'Kangra', 'Kapurthala', 'Kasauli', 'Kashipur',
    'Kasol', 'Khadur Sahib', 'Khamanon', 'Khanna', 'Kharar', 'Kiratpur sahib', 'Kot Kapura',
    'Kotdwar', 'Kufri', 'Kullu', 'Kurali', 'Kurukshetra', 'Lehra', 'Lehragaga', 'Lucknow',
    'Ludhiana', 'Malerkotla', 'Malout', 'Manali', 'Mandi', 'Manikaran', 'Mansa', 'Mashobra',
    'Mathura', 'Mcleodganj', 'Meerut', 'Moga', 'Mohali', 'Mohali Airport', 'Morinda', 'Mukerian',
    'Murthal', 'Mussoorie', 'Nabha', 'Nadaun', 'Nahan', 'Naina Devi', 'Nainital', 'Nakodar',
    'Nangal', 'Narkanda', 'Nawanshahr', 'New Chandigarh', 'New Delhi', 'New Delhi Railway Station',
    'Noida', 'Nurpur', 'Nurpur Bedi', 'Palampur', 'Panchkula', 'Paonta Sahib', 'Parwanoo',
    'Pathankot', 'Patiala', 'Patran', 'Phagwara', 'Phillaur', 'Pinjore', 'Raikot', 'Rajpura',
    'Rajpura Railway Station', 'Rampur', 'Rampur Bushahr', 'Rampura Phul', 'Rishikesh', 'Roorkee',
    'Ropar', 'Rupnagar', 'Samana', 'Samrala', 'Sangrur', 'Shahbad', 'Shahkot', 'Shimla', 'Sirhind',
    'Sirsa', 'Solan', 'Sri Muktsar Sahib', 'Subathu', 'Sujanpur Tira', 'Sultanpur', 'Sultanpur Lodhi',
    'Sunam', 'Sundar Nagar', 'Talwandi Sabo', 'Talwara', 'Tapa', 'Tarn Taran', 'Theog', 'Udhampur',
    'Una', 'Vaishno Devi', 'Yamuna Nagar', 'Zira', 'Zirakpur'
  ];

  const serviceTypes = [
    { id: 'oneway', label: 'ONE WAY' },
    { id: 'local', label: 'LOCAL' },
    { id: 'tour', label: 'TOUR' },
    { id: 'roundtrip', label: 'ROUND TRIP' },
    { id: 'tempo', label: 'TEMPO TRAVELLER' },
    { id: 'urbania', label: 'FORCE URBANIA' }
  ];

  const getButtonText = () => {
    const buttonTexts = {
      oneway: 'Search One Way Trip',
      local: 'Search Local Trip',
      tour: 'Search Tour',
      roundtrip: 'Search Round Trip',
      tempo: 'Search Tempo Traveller',
      urbania: 'Search Force Urbania'
    };
    return buttonTexts?.[activeTab] || 'Search Trip';
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTimeSelect = (time) => {
    handleInputChange('time', time);
  };

  const handleSearch = () => {
    if (activeTab === 'local') {
      if (!formData?.city || !formData?.date || !formData?.time) {
        alert('Please fill in all required fields');
        return;
      }
    } else {
      if (!formData?.from || !formData?.to || !formData?.date || !formData?.time) {
        alert('Please fill in all required fields');
        return;
      }
    }
    navigate('/car-selection', { 
      state: { 
        route: {
          from: formData?.from,
          to: formData?.to
        },
        serviceType: activeTab,
        date: formData?.date,
        time: formData?.time,
        city: formData?.city,
        returnDate: formData?.returnDate
      } 
    });
  };

  const filterCities = (searchTerm) => {
    if (!searchTerm) return cities;
    return cities?.filter(city => 
      city?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    );
  };

  const handleCitySelect = (city, field) => {
    if (field === 'from') {
      handleInputChange('from', city);
      setFromSearchTerm(city);
      setShowFromDropdown(false);
    } else if (field === 'to') {
      handleInputChange('to', city);
      setToSearchTerm(city);
      setShowToDropdown(false);
    } else if (field === 'city') {
      handleInputChange('city', city);
      setCitySearchTerm(city);
      setShowCityDropdown(false);
    }
  };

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

  return (
    <section className="relative bg-gradient-to-br from-blue-500 via-blue-400 to-cyan-300 min-h-[450px] flex items-center pt-24 md:pt-20 lg:pt-24 pb-12">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
          {serviceTypes?.map((service) => (
            <button
              key={service?.id}
              onClick={() => setActiveTab(service?.id)}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 ${
                activeTab === service?.id
                  ? 'bg-white text-gray-800 shadow-lg'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {service?.label}
            </button>
          ))}
        </div>

        {/* Booking Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-2 max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-stretch gap-0">
            {activeTab === 'local' ? (
              /* LOCAL Tab - Choose City Field */
              (<div className="flex-1 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-gray-200 relative" ref={cityDropdownRef}>
                <label className="text-xs text-gray-500 uppercase mb-1 block">Choose City</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="CITY"
                    value={citySearchTerm}
                    onChange={(e) => {
                      setCitySearchTerm(e?.target?.value);
                      handleInputChange('city', e?.target?.value);
                      setShowCityDropdown(true);
                    }}
                    onFocus={() => setShowCityDropdown(true)}
                    className="text-lg sm:text-2xl font-bold text-gray-900 w-full outline-none placeholder:text-gray-400"
                  />
                </div>
                {showCityDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
                    {filterCities(citySearchTerm)?.length > 0 ? (
                      filterCities(citySearchTerm)?.map((city, index) => (
                        <div
                          key={index}
                          onClick={() => handleCitySelect(city, 'city')}
                          className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-gray-800 border-b border-gray-100 last:border-b-0"
                        >
                          {city}
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-2 text-gray-500">No cities found</div>
                    )}
                  </div>
                )}
              </div>)
            ) : (
              /* Other Tabs - FROM/TO Fields */
              (<>
                {/* FROM Field */}
                <div className="flex-1 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-gray-200 relative" ref={fromDropdownRef}>
                  <label className="text-xs text-gray-500 uppercase mb-1 block">Pickup City</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="FROM"
                      value={fromSearchTerm}
                      onChange={(e) => {
                        setFromSearchTerm(e?.target?.value);
                        handleInputChange('from', e?.target?.value);
                        setShowFromDropdown(true);
                      }}
                      onFocus={() => setShowFromDropdown(true)}
                      className="text-lg sm:text-2xl font-bold text-gray-900 w-full outline-none placeholder:text-gray-400"
                    />
                  </div>
                  {showFromDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
                      {filterCities(fromSearchTerm)?.length > 0 ? (
                        filterCities(fromSearchTerm)?.map((city, index) => (
                          <div
                            key={index}
                            onClick={() => handleCitySelect(city, 'from')}
                            className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-gray-800 border-b border-gray-100 last:border-b-0"
                          >
                            {city}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-2 text-gray-500">No cities found</div>
                      )}
                    </div>
                  )}
                </div>
                {/* Swap Icon */}
                <div className="hidden lg:flex items-center justify-center -mx-4 z-10">
                  <div className="bg-gray-200 rounded-full p-2">
                    <Icon name="ArrowLeftRight" size={20} className="text-gray-600" />
                  </div>
                </div>
                {/* TO Field */}
                <div className="flex-1 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-gray-200 relative" ref={toDropdownRef}>
                  <label className="text-xs text-gray-500 uppercase mb-1 block">Drop-off-City</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="TO"
                      value={toSearchTerm}
                      onChange={(e) => {
                        setToSearchTerm(e?.target?.value);
                        handleInputChange('to', e?.target?.value);
                        setShowToDropdown(true);
                      }}
                      onFocus={() => setShowToDropdown(true)}
                      className="text-lg sm:text-2xl font-bold text-gray-900 w-full outline-none placeholder:text-gray-400"
                    />
                  </div>
                  {showToDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
                      {filterCities(toSearchTerm)?.length > 0 ? (
                        filterCities(toSearchTerm)?.map((city, index) => (
                          <div
                            key={index}
                            onClick={() => handleCitySelect(city, 'to')}
                            className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-gray-800 border-b border-gray-100 last:border-b-0"
                          >
                            {city}
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-2 text-gray-500">No cities found</div>
                      )}
                    </div>
                  )}
                </div>
              </>)
            )}

            {/* Date Field */}
            <div className="flex-1 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-gray-200">
              <label className="text-xs text-gray-500 uppercase mb-1 block">{activeTab === 'local' ? 'Pickup' : 'Pickup'}</label>
              <input
                value={formData?.date}
                onChange={(e) => handleInputChange('date', e?.target?.value)}
                min={new Date()?.toISOString()?.split('T')?.[0]}
                className="w-full text-gray-800 font-medium focus:outline-none bg-transparent cursor-pointer"
                placeholder="Select date"
                readOnly
                onClick={() => setShowPickupDatePicker(true)}
              />
            </div>

            <DatePicker
              isOpen={showPickupDatePicker}
              onClose={() => setShowPickupDatePicker(false)}
              onSelect={(date) => {
                handleInputChange('date', date);
                setShowPickupDatePicker(false);
              }}
              initialDate={formData?.date}
              minDate={new Date()?.toISOString()?.split('T')?.[0]}
            />

            {/* Return Date Field - Only for Round Trip */}
            {activeTab === 'roundtrip' && (
              <div className="flex-1 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-gray-200">
                <label className="text-xs text-gray-500 uppercase mb-1 block">Return</label>
                <input
                  value={formData?.returnDate}
                  onChange={(e) => handleInputChange('returnDate', e?.target?.value)}
                  min={formData?.date || new Date()?.toISOString()?.split('T')?.[0]}
                  className="w-full text-gray-800 font-medium focus:outline-none bg-transparent cursor-pointer"
                  placeholder="Select return date"
                  readOnly
                  onClick={() => setShowReturnDatePicker(true)}
                />
              </div>
            )}

            <DatePicker
              isOpen={showReturnDatePicker}
              onClose={() => setShowReturnDatePicker(false)}
              onSelect={(date) => {
                handleInputChange('returnDate', date);
                setShowReturnDatePicker(false);
              }}
              initialDate={formData?.returnDate}
              minDate={formData?.date || new Date()?.toISOString()?.split('T')?.[0]}
            />

            {/* Time Field */}
            <div className="flex-1 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-gray-200">
              <label className="text-xs text-gray-500 uppercase mb-1 block">Time</label>
              <div 
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setShowTimePicker(true)}
              >
                <input
                  type="text"
                  value={formData?.time}
                  readOnly
                  placeholder="05:44"
                  className="text-lg font-semibold text-gray-900 w-full outline-none cursor-pointer placeholder:text-gray-400"
                />
                <Icon name="Clock" size={20} className="text-gray-400" />
              </div>
            </div>

            {/* Search Button */}
            <div className="lg:w-auto">
              <button
                onClick={handleSearch}
                className="w-full lg:w-auto bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-8 py-6 lg:py-0 lg:h-full rounded-b-2xl lg:rounded-r-2xl lg:rounded-l-none transition-colors duration-300 whitespace-nowrap"
              >
                {getButtonText()}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Time Picker Modal */}
      <TimePicker
        isOpen={showTimePicker}
        onClose={() => setShowTimePicker(false)}
        onSelect={handleTimeSelect}
        initialTime={formData?.time}
      />
    </section>
  );
};

export default HeroSection;