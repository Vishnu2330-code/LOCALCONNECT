import React, { useEffect, useState } from 'react';
import { Users, ShieldCheck, Calendar, DollarSign, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

export const AdminDashboardPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.getAdminAnalytics();
        if (res.data) setAnalytics(res.data);
      } catch (err) {
        console.error('Failed to load admin analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const {
    totalCustomers = 0,
    totalProviders = 0,
    verifiedProviders = 0,
    pendingVerifications = 0,
    totalBookings = 0,
    grossBookingValuePaise = 0,
    platformCommissionPaise = 0,
    pendingSettlementPaise = 0,
    bookingStatusCounts = {},
  } = analytics || {};

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Platform Analytics & Performance</h1>
        <p className="text-xs text-slate-400 mt-1">Real-time marketplace telemetry for Madurai cluster</p>
      </div>

      {/* 4 Primary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-adminSurface p-5 rounded-2xl border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Gross Booking Value</span>
            <DollarSign className="w-4 h-4 text-purple-400" />
          </div>
          <span className="text-2xl font-black text-white">{formatINR(grossBookingValuePaise)}</span>
          <span className="text-[11px] text-slate-500 block mt-1">Total customer invoices</span>
        </div>

        <div className="bg-adminSurface p-5 rounded-2xl border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Platform Commission</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl font-black text-emerald-400">{formatINR(platformCommissionPaise)}</span>
          <span className="text-[11px] text-slate-500 block mt-1">10% marketplace fee revenue</span>
        </div>

        <div className="bg-adminSurface p-5 rounded-2xl border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Verified Providers</span>
            <ShieldCheck className="w-4 h-4 text-sky-400" />
          </div>
          <span className="text-2xl font-black text-sky-400">{verifiedProviders}</span>
          <span className="text-[11px] text-slate-500 block mt-1">Out of {totalProviders} registered</span>
        </div>

        <div className="bg-adminSurface p-5 rounded-2xl border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Bookings</span>
            <Calendar className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-2xl font-black text-white">{totalBookings}</span>
          <span className="text-[11px] text-slate-500 block mt-1">{totalCustomers} active customers</span>
        </div>
      </div>

      {/* Verification Attention Callout */}
      {pendingVerifications > 0 && (
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <h3 className="text-xs font-bold text-amber-300">
                {pendingVerifications} Provider Application(s) Awaiting Review
              </h3>
              <p className="text-[11px] text-amber-400/80">
                Screen identity and trade documents to activate new technicians.
              </p>
            </div>
          </div>
          <Link
            to="/admin/verifications"
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5"
          >
            <span>Review Applications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Booking Status Distribution */}
      <div className="bg-adminSurface rounded-2xl border border-slate-800 p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
          Booking Lifecycle Distribution
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-center">
          {Object.entries(bookingStatusCounts).map(([status, count]) => (
            <div key={status} className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">
              <span className="text-lg font-black text-white">{count}</span>
              <span className="text-[10px] text-slate-400 uppercase font-bold block mt-1">
                {status.replace(/_/g, ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
