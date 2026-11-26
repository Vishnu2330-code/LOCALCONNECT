import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import DemoBanner from '../components/common/DemoBanner';
import LandingPage from '../pages/LandingPage';
import ServicesPage from '../pages/ServicesPage';
import SearchPage from '../pages/SearchPage';
import ProviderProfilePage from '../pages/ProviderProfilePage';
import BookingPage from '../pages/BookingPage';
import CustomerBookingsPage from '../pages/CustomerBookingsPage';
import BookingTrackingPage from '../pages/BookingTrackingPage';
import CustomerPaymentPage from '../pages/CustomerPaymentPage';
import CustomerChatPage from '../pages/CustomerChatPage';
import LoginPage from '../pages/LoginPage';
import RegisterCustomerPage from '../pages/RegisterCustomerPage';
import RegisterProviderPage from '../pages/RegisterProviderPage';
import ProviderDashboardPage from '../pages/provider/ProviderDashboardPage';
import ProviderServicesPage from '../pages/provider/ProviderServicesPage';
import ProviderEarningsPage from '../pages/provider/ProviderEarningsPage';

export const AppRoutes = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <DemoBanner />
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:category" element={<ServicesPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/providers/:id" element={<ProviderProfilePage />} />
          <Route path="/how-it-works" element={<LandingPage />} />

          {/* Auth Routes */}
          <Route path="/customer/login" element={<LoginPage />} />
          <Route path="/customer/register" element={<RegisterCustomerPage />} />
          <Route path="/provider/login" element={<LoginPage />} />
          <Route path="/provider/register" element={<RegisterProviderPage />} />

          {/* Customer Routes */}
          <Route path="/customer/book/:serviceId" element={<BookingPage />} />
          <Route path="/customer/bookings" element={<CustomerBookingsPage />} />
          <Route path="/customer/tracking/:id" element={<BookingTrackingPage />} />
          <Route path="/customer/payment/:bookingId" element={<CustomerPaymentPage />} />
          <Route path="/customer/chat" element={<CustomerChatPage />} />

          {/* Provider Routes */}
          <Route path="/provider/dashboard" element={<ProviderDashboardPage />} />
          <Route path="/provider/services" element={<ProviderServicesPage />} />
          <Route path="/provider/earnings" element={<ProviderEarningsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default AppRoutes;
