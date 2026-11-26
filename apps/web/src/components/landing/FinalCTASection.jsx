import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, Briefcase } from 'lucide-react';

export const FinalCTASection = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[140px] pointer-events-none rounded-full"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-purple-300 border border-white/15 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Your Neighborhood. Connected.</span>
        </div>

        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Ready to experience hassle-free home services in Madurai?
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Book trusted electricians, plumbers, and technicians in minutes with transparent upfront pricing, verified safeguards, and guaranteed satisfaction.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/services"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-sm shadow-xl hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-2"
          >
            <span>Book a Service Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/provider/register"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition-all flex items-center justify-center gap-2"
          >
            <Briefcase className="w-4 h-4 text-purple-300" />
            <span>Join as a Professional</span>
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Identity Verified Technicians</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Secure Razorpay Checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Tamil & English Bilingual Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
