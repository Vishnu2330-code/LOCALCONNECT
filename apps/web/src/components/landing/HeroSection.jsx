import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, ShieldCheck, ArrowRight, Zap, Droplet, Wind, Sparkles, Bike } from 'lucide-react';
import { MiniatureCityScene } from './three/MiniatureCityScene';
import { INITIAL_CITY } from '@localconnect/shared';

export const HeroSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [locality, setLocality] = useState('All Localities');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchTerm)}&locality=${encodeURIComponent(locality)}`);
  };

  return (
    <section className="relative pt-6 pb-20 overflow-hidden bg-gradient-to-b from-purple-50/50 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100/80 border border-purple-200 text-purple-800 text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
            <span>Hyperlocal Marketplace Live in Madurai • Certified Technicians</span>
          </div>
        </div>

        {/* Hero Title & Subheading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Local Experts.{' '}
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">
              Instant Solutions.
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            {t('common.subheading')}
          </p>

          {/* Interactive Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 max-w-2xl mx-auto bg-white p-2 rounded-2xl shadow-xl border border-slate-200/80 flex flex-col sm:flex-row items-center gap-2"
          >
            {/* Locality Dropdown */}
            <div className="w-full sm:w-auto flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700">
              <MapPin className="w-4 h-4 text-purple-600 shrink-0" />
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="bg-transparent font-medium focus:outline-none cursor-pointer w-full"
              >
                <option value="All Localities">All Madurai</option>
                {INITIAL_CITY.localities.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Keyword Input */}
            <div className="w-full flex-1 flex items-center px-3 py-1">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                placeholder={t('common.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-semibold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span>{t('common.findService')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Category Badges */}
          <div className="mt-5 flex flex-wrap justify-center items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-400">Popular:</span>
            <button
              onClick={() => navigate('/services/electrician')}
              className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-purple-300 hover:text-purple-600 transition-colors inline-flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Electrician
            </button>
            <button
              onClick={() => navigate('/services/plumber')}
              className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-purple-300 hover:text-purple-600 transition-colors inline-flex items-center gap-1.5"
            >
              <Droplet className="w-3.5 h-3.5 text-sky-500" />
              Plumber
            </button>
            <button
              onClick={() => navigate('/services/ac-repair')}
              className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-purple-300 hover:text-purple-600 transition-colors inline-flex items-center gap-1.5"
            >
              <Wind className="w-3.5 h-3.5 text-teal-500" />
              AC Repair
            </button>
            <button
              onClick={() => navigate('/services/bike-service')}
              className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-purple-300 hover:text-purple-600 transition-colors inline-flex items-center gap-1.5"
            >
              <Bike className="w-3.5 h-3.5 text-indigo-500" />
              Bike Service
            </button>
          </div>
        </div>

        {/* 3D Interactive City Canvas */}
        <div className="mt-4">
          <MiniatureCityScene />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
