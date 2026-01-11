import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../components/SEO';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import { Phone, BookOpen } from 'lucide-react';

const Blogs = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Blogs - Travel Tips & Guides | Advait Tour and Travels"
        description="Read travel tips, destination guides, and taxi service insights from Advait Tour and Travels. Stay updated with the latest travel information."
        keywords="travel blogs, taxi tips, destination guides, chandigarh travel, advait travels blog"
        canonicalUrl={`${window.location?.origin}/blogs`}
        ogTitle="Blogs - Travel Tips & Guides | Advait Tour and Travels"
        ogDescription="Read travel tips, destination guides, and taxi service insights from Advait Tour and Travels."
        ogUrl={`${window.location?.origin}/blogs`}
      />
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="py-20">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 py-20 mb-12">
            <div className="container mx-auto px-4 text-center">
              <BookOpen className="w-16 h-16 text-white mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Blogs
              </h1>
              <p className="text-xl text-white max-w-3xl mx-auto">
                Travel Tips, Guides & Insights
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
                We're working on bringing you exciting travel content, destination guides, and helpful tips for your journeys.
              </p>
              <p className="text-lg text-gray-700">
                In the meantime, feel free to contact us for any travel inquiries or booking assistance.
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

export default Blogs;