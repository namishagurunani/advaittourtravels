import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Main navigation items for desktop navbar
  const mainNavItems = [
    { label: 'Popular Cities', path: '/route-details' },
    { label: 'Tour Packages', path: '/service-selection' },
    { label: 'Tempo Traveller', path: '/car-selection' },
    { label: 'Force Urbania', path: '/car-details' },
    { label: 'Our Services', path: '/service-selection' },
  ];

  // All navigation items for mobile menu
  const navigationItems = [
    { label: 'Home', path: '/homepage' },
    { label: 'Popular Cities', path: '/route-details' },
    { label: 'Tour Packages', path: '/service-selection' },
    { label: 'Tempo Traveller', path: '/car-selection' },
    { label: 'Force Urbania', path: '/car-details' },
    { label: 'Local Cab', path: '/service-selection' },
    { label: 'Self Drive Car Rental', path: '/car-selection' },
    { label: 'Wedding Car', path: '/car-selection' },
    { label: 'Yatra', path: '/service-selection' },
    { label: 'Daily Pick & Drop', path: '/service-selection' },
    { label: 'Corporate Car Rental', path: '/service-selection' },
    { label: 'Monthly Cab Service', path: '/service-selection' },
    { label: 'Our Cabs', path: '/car-selection' },
    { label: 'Reviews', path: '/contact-support' },
    { label: 'Blogs', path: '/service-selection' },
    { label: 'FAQ', path: '/contact-support' },
    { label: 'About Us', path: '/homepage' },
    { label: 'Contact Us', path: '/contact-support' },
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
    window.location.href = '/contact-support';
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white'
        }`}
      >
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Hamburger Menu - Left Side with Yellow Background */}
            <button
              onClick={handleMobileMenuToggle}
              className="p-3 rounded bg-yellow-400 text-gray-900 hover:bg-yellow-500 transition-colors focus-ring lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} strokeWidth={2.5} />
            </button>

            {/* Logo with Creative Text - Left */}
            <Link
              to="/homepage"
              className="flex items-center gap-2 group ml-0 lg:ml-0"
              onClick={handleNavClick}
            >
              <div className="flex items-center justify-center">
                <img 
                  src="/assets/images/image-1768073645428.png" 
                  alt="Advait Travels Logo" 
                  className="h-[1.5rem] lg:h-[1.875rem] w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl lg:text-3xl font-heading font-bold text-blue-600 tracking-wide leading-tight">
                  Advait
                </span>
                <span className="text-sm lg:text-base font-heading font-medium text-orange-500 tracking-wide leading-tight">
                  Travels
                </span>
              </div>
            </Link>

            {/* Main Navigation Items - Center (visible on desktop) */}
            <nav className="hidden lg:flex items-center gap-2 flex-1 justify-center">
              {mainNavItems?.map((item) => (
                <Link
                  key={item?.path + item?.label}
                  to={item?.path}
                  className={`px-4 py-2 rounded font-semibold text-sm transition-all duration-200 whitespace-nowrap uppercase ${
                    isActivePath(item?.path)
                      ? 'bg-blue-600 text-white' :'text-gray-800 hover:text-blue-600'
                  }`}
                >
                  {item?.label}
                </Link>
              ))}
              <button
                onClick={handleCallMeBack}
                className="px-4 py-2 rounded font-semibold text-sm transition-all duration-200 whitespace-nowrap uppercase text-gray-800 hover:text-blue-600"
              >
                Call Me Back
              </button>
            </nav>

            {/* Phone Number & WhatsApp - Right Side */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={handlePhoneClick}
                className="flex items-center gap-2 px-4 py-2.5 bg-yellow-400 text-gray-900 rounded font-bold hover:bg-yellow-500 transition-all duration-200"
              >
                <Icon name="Phone" size={18} />
                <span className="text-sm">+91-7998666660</span>
              </button>
              <Button
                variant="default"
                size="default"
                onClick={handleWhatsAppClick}
                className="bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-2.5 whatsapp-pulse uppercase text-sm"
              >
                WhatsApp
              </Button>
            </div>

            {/* Mobile Phone & WhatsApp */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={handlePhoneClick}
                className="p-2.5 bg-yellow-400 text-gray-900 rounded-lg hover:bg-yellow-500 transition-colors"
                aria-label="Call us"
              >
                <Icon name="Phone" size={20} />
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="p-2.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors whatsapp-pulse"
                aria-label="WhatsApp"
              >
                <Icon name="MessageCircle" size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Sidebar */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleMobileMenuToggle}
          />

          <div className="fixed inset-y-0 left-0 w-full max-w-sm bg-white shadow-2xl animate-slide-right">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-blue-600">
              <div className="flex items-center gap-3">
                <img 
                  src="/assets/images/image-1768073645428.png" 
                  alt="Advait Travels Logo" 
                  className="w-10 h-10 object-contain"
                />
                <span className="text-lg font-heading font-bold text-white">
                  Advait Travels
                </span>
              </div>
              <button
                onClick={handleMobileMenuToggle}
                className="p-2 rounded-lg text-white hover:bg-blue-700 transition-colors"
                aria-label="Close menu"
              >
                <Icon name="X" size={24} />
              </button>
            </div>

            <nav className="flex flex-col p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-200px)]">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path + item?.label}
                  to={item?.path}
                  onClick={handleNavClick}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                    isActivePath(item?.path)
                      ? 'bg-blue-600 text-white' :'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <span>{item?.label}</span>
                </Link>
              ))}

              <div className="pt-4 space-y-3 border-t border-gray-200 mt-4">
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => {
                    handleNavClick();
                    window.location.href = '/route-selection';
                  }}
                  fullWidth
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold"
                >
                  Book Taxi
                </Button>
                <button
                  onClick={handlePhoneClick}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all duration-200"
                >
                  <Icon name="Phone" size={20} />
                  <span>+91-7998666660</span>
                </button>
                <Button
                  variant="default"
                  size="lg"
                  onClick={() => {
                    handleWhatsAppClick();
                    handleNavClick();
                  }}
                  fullWidth
                  className="bg-green-500 hover:bg-green-600 text-white font-bold whatsapp-pulse"
                >
                  WhatsApp Us
                </Button>
              </div>
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
              <p className="text-sm text-center text-gray-600">
                Your Journey, Our Passion
              </p>
              <p className="text-xs text-center text-gray-500 mt-1">
                © 2026 Advait Travels. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;