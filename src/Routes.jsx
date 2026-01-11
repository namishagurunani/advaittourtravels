import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import FloatingContactButtons from "components/FloatingContactButtons";
import NotFound from "pages/NotFound";
import BookingConfirmation from './pages/booking-confirmation';
import ContactSupport from './pages/contact-support';
import UserDashboard from './pages/user-dashboard';
import RouteDetails from './pages/route-details';
import Homepage from './pages/homepage';
import ServiceSelection from './pages/service-selection';
import RouteSelection from './pages/route-selection';
import CarSelection from './pages/car-selection';
import CarDetails from './pages/car-details';
import EnquiryDetails from './pages/enquiry-details';
import SearchResults from './pages/search-results';
import TourPackageDetails from './pages/tour-package-details';
import TempoTravellerDetails from './pages/tempo-traveller-details';
import TempoTravellerBooking from './pages/tempo-traveller-booking';
import ForceUrbaniaDetails from './pages/force-urbania-details';
import DelhiToLudhiana from './pages/delhi-to-ludhiana';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <FloatingContactButtons />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        <Route path="/contact-support" element={<ContactSupport />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/route-details" element={<RouteDetails />} />
        <Route path="/delhi-to-ludhiana" element={<DelhiToLudhiana />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="/service-selection" element={<ServiceSelection />} />
        <Route path="/route-selection" element={<RouteSelection />} />
        <Route path="/car-selection" element={<CarSelection />} />
        <Route path="/car-details" element={<CarDetails />} />
        <Route path="/enquiry-details" element={<EnquiryDetails />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/tour-package-details" element={<TourPackageDetails />} />
        <Route path="/tempo-traveller-details" element={<TempoTravellerDetails />} />
        <Route path="/tempo-traveller-booking" element={<TempoTravellerBooking />} />
        <Route path="/force-urbania-details" element={<ForceUrbaniaDetails />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
