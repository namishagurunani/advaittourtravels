import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import CallMeBackPopup from '../CallMeBackPopup';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isCallMeBackOpen, setIsCallMeBackOpen] = useState(false);
  const location = useLocation();

  // Main navigation items for desktop navbar
  const mainNavItems = [
    { label: 'Popular Cities', path: '/popular-cities' },
    { label: 'Tour Packages', path: '/tour-packages' },
    { label: 'Tempo Traveller', path: '/tempo-traveller' },
    { label: 'Force Urbania', path: '/force-urbania' },
  ];

  // Our Services dropdown items
  const servicesDropdownItems = [
    { label: 'Local Cab', path: '/local-cab' },
    { label: 'Self Drive Car Rental Service', path: '/self-drive' },
    { label: 'Wedding Car', path: '/wedding-car' },
    { label: 'Yatra', path: '/yatra' },
    { label: 'Daily Pick & Drop Service', path: '/daily-pick-drop' },
    { label: 'Corporate Car Rental', path: '/corporate-car-rental' },
    { label: 'Monthly Cab Service', path: '/monthly-cab-service' },
  ];

  // All navigation items for mobile menu
  const navigationItems = [
    { label: 'Home', path: '/homepage' },
    { label: 'Popular Cities', path: '/popular-cities' },
    { label: 'Tour Packages', path: '/tour-packages' },
    { label: 'Tempo Traveller', path: '/tempo-traveller' },
    { label: 'Force Urbania', path: '/force-urbania' },
    { label: 'Local Cab', path: '/local-cab' },
    { label: 'Self Drive Car Rental', path: '/self-drive' },
    { label: 'Wedding Car', path: '/wedding-car' },
    { label: 'Yatra', path: '/yatra' },
    { label: 'Daily Pick & Drop', path: '/daily-pick-drop' },
    { label: 'Corporate Car Rental', path: '/corporate-car-rental' },
    { label: 'Our Cabs', path: '/car-selection' },
    { label: 'Reviews', path: '/reviews' },
    { label: 'Blogs', path: '/blogs' },
    { label: 'FAQ', path: '/faq' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Contact Us', path: '/contact-us' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/917998666660', '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+917998666660';
  };

  const handleCallMeBack = () => {
    setIsCallMeBackOpen(true);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center">
                <Icon name="Car" size={24} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900">Advait</span>
                <span className="text-sm text-blue-600 font-semibold">Travels</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {mainNavItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`text-sm font-semibold transition-colors duration-200 ${
                    isActivePath(item?.path)
                      ? 'text-blue-600' :'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {item?.label}
                </Link>
              ))}
              
              {/* Our Services Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                  className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors duration-200"
                >
                  OUR SERVICES
                  <Icon name={isServicesDropdownOpen ? "ChevronUp" : "ChevronDown"} size={16} />
                </button>
                
                {isServicesDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    {servicesDropdownItems?.map((item) => (
                      <Link
                        key={item?.path}
                        to={item?.path}
                        onClick={() => setIsServicesDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                      >
                        {item?.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={handlePhoneClick}
                className="flex items-center gap-2 px-4 py-2.5 bg-yellow-400 text-gray-900 rounded font-bold hover:bg-yellow-500 transition-all duration-200"
              >
                <Icon name="Phone" size={18} />
                <span className="text-sm">+91-79986-66660</span>
              </button>
              <Button
                variant="default"
                size="sm"
                onClick={handleCallMeBack}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Call Me Back
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={handleMobileMenuToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} className="text-gray-900" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleMobileMenuToggle}
          />
          <div className="fixed top-0 right-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center">
                    <Icon name="Car" size={20} className="text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-gray-900">Advait</span>
                    <span className="text-xs text-blue-600 font-semibold">Travels</span>
                  </div>
                </div>
                <button
                  onClick={handleMobileMenuToggle}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <Icon name="X" size={24} className="text-gray-900" />
                </button>
              </div>

              <nav className="space-y-2 mb-6">
                {navigationItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={handleNavClick}
                    className={`block px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                      isActivePath(item?.path)
                        ? 'bg-blue-50 text-blue-600' :'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {item?.label}
                  </Link>
                ))}
              </nav>

              <div className="space-y-3 pt-6 border-t border-gray-200">
                <button
                  onClick={handlePhoneClick}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all duration-200"
                >
                  <Icon name="Phone" size={20} />
                  <span>+91-79986-66660</span>
                </button>
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => {
                    handleCallMeBack();
                    handleNavClick();
                  }}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900"
                >
                  Call Me Back
                </Button>
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-all duration-200"
                >
                  <Icon name="MessageCircle" size={20} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Call Me Back Popup */}
      <CallMeBackPopup 
        isOpen={isCallMeBackOpen} 
        onClose={() => setIsCallMeBackOpen(false)} 
      />
    </>
  );
};

export default Header;