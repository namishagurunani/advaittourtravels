import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
  title = 'Advait Travels - Premium Taxi Booking & Travel Services | Ludhiana to Delhi, Chandigarh to Haridwar',
  description = 'Book premium taxi services with Advait Travels. Ludhiana to Delhi taxi, Chandigarh to Haridwar one way cab, book taxi city to city. 24/7 airport taxi, Force Urbania, Tempo Traveller, local cabs, and outstation packages. Trusted, safe, and affordable cab booking.',
  keywords = 'advait travels, ludhiana to delhi taxi, chandigarh to haridwar one way, book taxi city to city, taxi service Chandigarh, cab booking Chandigarh, airport taxi Chandigarh, Force Urbania booking, Tempo Traveller Chandigarh, Chandigarh to Manali taxi, Chandigarh to Delhi cab, outstation taxi, wedding car rental, corporate cab service, ludhiana taxi service, delhi to chandigarh cab, intercity taxi booking',
  ogTitle,
  ogDescription,
  ogImage = '/assets/images/image-1768073645428.png',
  ogUrl,
  canonicalUrl,
  structuredData,
  noIndex = false,
}) => {
  const siteUrl = window.location?.origin;
  const currentUrl = canonicalUrl || window.location?.href;
  const finalOgTitle = ogTitle || title;
  const finalOgDescription = ogDescription || description;
  const finalOgImage = ogImage?.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;
  const finalOgUrl = ogUrl || currentUrl;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={finalOgUrl} />
      <meta property="og:title" content={finalOgTitle} />
      <meta property="og:description" content={finalOgDescription} />
      <meta property="og:image" content={finalOgImage} />
      <meta property="og:site_name" content="Advait Travels" />
      <meta property="og:locale" content="en_IN" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={finalOgUrl} />
      <meta name="twitter:title" content={finalOgTitle} />
      <meta name="twitter:description" content={finalOgDescription} />
      <meta name="twitter:image" content={finalOgImage} />
      
      {/* Additional SEO Tags */}
      <meta name="author" content="Advait Travels" />
      <meta name="geo.region" content="IN-CH" />
      <meta name="geo.placename" content="Chandigarh" />
      <meta name="geo.position" content="30.7333;76.7794" />
      <meta name="ICBM" content="30.7333, 76.7794" />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;