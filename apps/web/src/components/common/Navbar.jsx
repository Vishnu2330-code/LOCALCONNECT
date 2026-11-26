import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store/useAuthStore';
import { LanguageToggle } from './LanguageToggle';
import {
  MapPin,
  Search,
  ShieldCheck,
  User,
  Calendar,
  Briefcase,
  LogOut,
  Menu,
  X,
  Layers,
} from 'lucide-react';
import { INITIAL_CITY } from '@localconnect/shared';

export const Navbar = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, selectedLocality, setLocality } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & City Badge */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-indigo-600 to-sky-400 flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
                LC
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-purple-600 transition-colors">
                  LOCAL<span className="text-purple-600">CONNECT</span>
                </span>
                <div className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Madurai
                </div>
              </div>
            </Link>

            {/* Locality Selector */}
            <div className="hidden md:flex items-center bg-slate-100/80 rounded-lg px-2.5 py-1 text-xs text-slate-700 border border-slate-200">
              <MapPin className="w-3.5 h-3.5 text-purple-600 mr-1.5" />
              <select
                value={selectedLocality}
                onChange={(e) => setLocality(e.target.value)}
                className="bg-transparent font-medium focus:outline-none cursor-pointer"
              >
                <option value="All Localities">All Localities</option>
                {INITIAL_CITY.localities.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            <Link to="/services" className="hover:text-purple-600 transition-colors flex items-center gap-1">
              <Layers className="w-4 h-4" />
              {t('common.services')}
            </Link>
            <Link to="/search" className="hover:text-purple-600 transition-colors flex items-center gap-1">
              <Search className="w-4 h-4" />
              {t('common.findService')}
            </Link>
            <Link to="/how-it-works" className="hover:text-purple-600 transition-colors">
              How It Works
            </Link>
            {!user || user.role === 'customer' ? (
              <Link
                to="/provider/register"
                className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center gap-1"
              >
                <Briefcase className="w-4 h-4" />
                {t('common.becomeProvider')}
              </Link>
            ) : null}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <LanguageToggle />

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                {user?.role === 'customer' && (
                  <Link
                    to="/customer/bookings"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    My Bookings
                  </Link>
                )}

                {user?.role === 'provider' && (
                  <Link
                    to="/provider/dashboard"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    Provider Hub
                  </Link>
                )}

                <div className="relative group">
                  <button className="flex items-center gap-2 p-1.5 rounded-full hover:bg-slate-100 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                      {user?.fullName?.charAt(0) || 'U'}
                    </div>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1 hidden group-hover:block transition-all">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-900 truncate">{user?.fullName}</p>
                      <p className="text-[10px] text-slate-500 capitalize">{user?.role}</p>
                    </div>
                    {user?.role === 'customer' && (
                      <Link
                        to="/customer/bookings"
                        className="block px-4 py-2 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                      >
                        My Bookings
                      </Link>
                    )}
                    {user?.role === 'provider' && (
                      <Link
                        to="/provider/dashboard"
                        className="block px-4 py-2 text-xs text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                      >
                        Provider Dashboard
                      </Link>
                    )}
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-1.5"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      {t('common.logout')}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/customer/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-purple-600 transition-colors"
                >
                  {t('common.login')}
                </Link>
                <Link
                  to="/customer/register"
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-purple-600 text-white hover:bg-purple-700 shadow-sm hover:shadow transition-all"
                >
                  {t('common.register')}
                </Link>
              </div>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-2 pb-6 space-y-3">
          <Link
            to="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-purple-600"
          >
            {t('common.services')}
          </Link>
          <Link
            to="/search"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-purple-600"
          >
            {t('common.findService')}
          </Link>
          <Link
            to="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700 hover:text-purple-600"
          >
            How It Works
          </Link>
          <Link
            to="/provider/register"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-indigo-600"
          >
            {t('common.becomeProvider')}
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
