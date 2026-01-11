import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../components/SEO';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Phone, Star } from 'lucide-react';

const Reviews = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Customer Reviews - Advait Tour and Travels | Real Experiences"
        description="Read genuine customer reviews and testimonials about Advait Tour and Travels taxi services. See what our satisfied customers have to say."
        keywords="advait travels reviews, customer testimonials, taxi service reviews, chandigarh cab reviews, customer feedback"
        canonicalUrl={`${window.location?.origin}/reviews`}
        ogTitle="Customer Reviews - Advait Tour and Travels"
        ogDescription="Read genuine customer reviews and testimonials about our taxi services."
        ogUrl={`${window.location?.origin}/reviews`}
      />
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="py-20">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 py-20 mb-12">
            <div className="container mx-auto px-4 text-center">
              <Star className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Customer Reviews
              </h1>
              <p className="text-xl text-white max-w-3xl mx-auto">
                Real Experiences, Real Satisfaction
              </p>
            </div>
          </div>

          {/* Coming Soon Section */}
          <div className="container mx-auto px-4 mb-16">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-12 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Coming Soon...
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                We're collecting and organizing customer reviews to share their experiences with you.
              </p>
              <p className="text-lg text-gray-700">
                Have you traveled with us? We'd love to hear about your experience! Contact us to share your feedback.
              </p>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 py-12">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                We're here for you 24/7!
              </h2>
              <p className="text-xl text-white mb-6">
                Give us a call anytime
              </p>
              <a
                href="tel:+917998666660"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold text-2xl rounded-full hover:bg-gray-100 transition-colors duration-300"
              >
                <Phone className="w-6 h-6" />
                +91-79986-66660
              </a>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Reviews;