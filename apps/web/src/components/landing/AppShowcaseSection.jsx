import React from 'react';
import { Smartphone, Laptop, CheckCircle, Bell, Shield, Zap } from 'lucide-react';

export const AppShowcaseSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-purple-600 uppercase tracking-widest">
            Cross-Platform Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Seamless on Web & Android Mobile
          </h2>
          <p className="text-sm text-slate-600 mt-3">
            Whether you are on your desktop at home or on the go with your Android smartphone, LOCALCONNECT synchronizes bookings, chats, and payment receipts in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Laptop Mockup Preview */}
          <div className="bg-slate-900 p-4 rounded-3xl shadow-2xl border border-slate-800">
            <div className="flex items-center gap-2 mb-3 px-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-[10px] text-slate-400 font-mono ml-2">https://localconnect.in/customer/dashboard</span>
            </div>
            <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 text-white space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-purple-400">Customer Dashboard</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">Live Status</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Active Bookings</span>
                  <span className="text-lg font-bold text-white">1</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Completed</span>
                  <span className="text-lg font-bold text-emerald-400">4</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Saved Localities</span>
                  <span className="text-lg font-bold text-sky-400">Madurai</span>
                </div>
              </div>
            </div>
          </div>

          {/* Android Smartphone Features */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Dedicated Android Mobile Application</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Built with React Native and Expo Router featuring native haptics, gesture bottom sheets, and offline caching.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Instant Push Notifications</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Real-time alerts when your service provider accepts the appointment, is on the way, or finishes the service.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-600 shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Secure Token Vault</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Session credentials stored safely via Expo SecureStore and rotating refresh token architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcaseSection;
