import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();
  const [phoneNumber, setPhoneNumber] = useState('');

  const footerLinks = [
    { label: 'Blogs', path: '/homepage' },
    { label: 'Reviews', path: '/homepage' },
    { label: 'FAQ', path: '/contact-support' },
    { label: 'About Us', path: '/homepage' },
    { label: 'Contact Us', path: '/contact-support' },
  ];

  const ourServices = [
    { label: 'Force Urbania', path: '/force-urbania-details' },
    { label: 'Tempo Traveller', path: '/tempo-traveller-details' },
    { label: 'Local Cab', path: '/service-selection' },
    { label: 'Taxi Tour Packages', path: '/homepage' },
    { label: 'Self drive car Rental Service', path: '/service-selection' },
    { label: 'Wedding Car', path: '/service-selection' },
    { label: 'Yatra', path: '/homepage' },
    { label: 'Daily Pick and Drop Service', path: '/service-selection' },
    { label: 'Corporate Car Rental', path: '/service-selection' },
    { label: 'Monthly Cab Service', path: '/service-selection' },
  ];

  const handleCallMe = () => {
    if (phoneNumber) {
      window.open(`tel:${phoneNumber}`, '_self');
    }
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Us Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">
              About Us
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              <span className="font-semibold text-white">Advait Travels</span> is one of the leading tour and travel companies in Chandigarh. With an aim of fulfilling the transportation needs of the customers, we have been providing our clients the best cab booking services
            </p>
          </div>

          {/* Footer Links Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Footer Links
            </h3>
            <ul className="space-y-3">
              {footerLinks?.map((link) => (
                <li key={link?.path}>
                  <Link
                    to={link?.path}
                    className="text-sm text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <Icon
                      name="ChevronRight"
                      size={14}
                      className="group-hover:translate-x-1 transition-transform duration-200"
                    />
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-3">
              {ourServices?.map((service) => (
                <li key={service?.label}>
                  <Link
                    to={service?.path}
                    className="text-sm text-gray-300 hover:text-white transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <Icon
                      name="ChevronRight"
                      size={14}
                      className="group-hover:translate-x-1 transition-transform duration-200"
                    />
                    {service?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">
              Contact Us
            </h3>
            <div className="space-y-4">
              <p className="text-lg font-semibold text-white">
                Hate filling out form?
              </p>
              <p className="text-sm text-gray-300">
                Let's start speak with our expert.
              </p>

              {/* Expert Info Card */}
              <div className="rounded-lg p-4 space-y-3 border border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                    <Icon name="User" size={32} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">Harsh Nagpal</p>
                    <p className="text-xs text-gray-400">Managing Director & Owner</p>
                  </div>
                </div>

                {/* Contact Options */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-300">
                    <Icon name="Phone" size={16} className="text-blue-400" />
                    <span className="text-sm font-semibold">Give a ring</span>
                  </div>
                  <a
                    href="tel:+917998666660"
                    className="text-blue-400 font-semibold text-sm hover:underline block"
                  >
                    +91-79986-66660
                  </a>

                  <div className="flex items-center gap-2 text-gray-300 mt-3">
                    <Icon name="MessageCircle" size={16} className="text-green-400" />
                    <span className="text-sm font-semibold">WhatsApp</span>
                  </div>
                  <a
                    href="https://wa.me/917998666660"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 font-semibold text-sm hover:underline block"
                  >
                    +91-79986-66660
                  </a>

                  <div className="flex items-center gap-2 text-gray-300 mt-3">
                    <Icon name="Mail" size={16} className="text-red-400" />
                    <span className="text-sm font-semibold">Get a Quote</span>
                  </div>
                  <a
                    href="mailto:harnamnagpal7@gmail.com"
                    className="text-red-400 font-semibold text-sm hover:underline block"
                  >
                    harnamnagpal7@gmail.com
                  </a>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-2 mt-4">
                <p className="text-sm font-semibold text-white">Contact Details</p>
                <div className="flex items-start gap-2 text-gray-300">
                  <Icon name="MapPin" size={16} className="mt-1 flex-shrink-0" />
                  <p className="text-sm">
                    h No -39, new shivpuri ludhiana
                  </p>
                </div>
              </div>

              {/* Phone Input and Call Me Button */}
              <div className="space-y-2 mt-4">
                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e?.target?.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleCallMe}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <Icon name="Phone" size={18} />
                  Call Me
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <p className="text-center text-sm text-gray-400">
            Advait Travels ©{currentYear} | All rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;