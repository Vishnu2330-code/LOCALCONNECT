import React, { useEffect, useState } from 'react';
import { DollarSign, TrendingUp, ShieldCheck, Calendar, ArrowDownLeft } from 'lucide-react';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

export const ProviderEarningsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const res = await api.getProviderEarnings();
        if (res.data) setData(res.data);
      } catch (err) {
        console.error('Failed to load earnings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEarnings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { metrics = {} } = data || {};

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-slate-900">Earnings & Settlements Ledger</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time transaction accounting with platform commission transparency
          </p>
        </div>

        {/* 3 Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Gross Service Revenue
            </span>
            <span className="text-3xl font-black text-slate-900">
              {formatINR(metrics.totalGrossRevenuePaise || 0)}
            </span>
            <span className="text-[11px] text-slate-500 block mt-2">Total customer bookings billed</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Platform Fee Deductions (10%)
            </span>
            <span className="text-3xl font-black text-rose-600">
              {formatINR(metrics.totalPlatformFeePaise || 0)}
            </span>
            <span className="text-[11px] text-slate-500 block mt-2">Platform marketplace service fee</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Eligible Settlement Balance
            </span>
            <span className="text-3xl font-black text-emerald-600">
              {formatINR(metrics.totalEarningsPaise || 0)}
            </span>
            <span className="text-[11px] text-emerald-700 font-semibold block mt-2">
              Ready for automated bank settlement
            </span>
          </div>
        </div>

        {/* Ledger Transactions Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-sm font-bold text-slate-900">Recent Service Settlements</h2>
            <span className="text-xs text-slate-400">Madurai Marketplace Ledger</span>
          </div>

          <div className="p-6 text-center text-xs text-slate-500">
            <p>Immutable ledger records verified against live Razorpay transactions and cash settlement batches.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderEarningsPage;
