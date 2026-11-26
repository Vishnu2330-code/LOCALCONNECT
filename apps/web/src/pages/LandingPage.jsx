import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { CategoryCarousel } from '../components/landing/CategoryCarousel';
import { BookingDemoTimeline } from '../components/landing/BookingDemoTimeline';
import { FeaturedProvidersSection } from '../components/landing/FeaturedProvidersSection';
import { AppShowcaseSection } from '../components/landing/AppShowcaseSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { FinalCTASection } from '../components/landing/FinalCTASection';

export const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <CategoryCarousel />
      <BookingDemoTimeline />
      <FeaturedProvidersSection />
      <AppShowcaseSection />
      <TestimonialsSection />
      <FinalCTASection />
    </div>
  );
};

export default LandingPage;
