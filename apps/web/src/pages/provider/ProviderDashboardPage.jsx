import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  ShieldCheck,
  MapPin,
  Phone,
  AlertCircle,
  Briefcase,
  Layers,
  DollarSign,
  Plus,
} from 'lucide-react';
import api from '@localconnect/api-client';
import { useAuthStore } from '../../store/useAuthStore';
import { formatINR } from '@localconnect/shared';

export const ProviderDashboardPage = () => {
  const { user } = useAuthStore();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [startOtp, setStartOtp] = useState('');
  const [activeOtpBookingId, setActiveOtpBookingId] = useState(null);

  const fetchDashboard = async () => {
    try {
      const res = await api.getProviderDashboard();
      if (res.data) setDashboardData(res.data);
    } catch (err) {
      console.error('Failed to load provider dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    const interval = setInterval(fetchDashboard, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = async (bookingId, status, extra = {}) => {
    setActionLoading(true);
    try {
      await api.updateBookingStatus(bookingId, status, extra);
      setActiveOtpBookingId(null);
      setStartOtp('');
      await fetchDashboard();
    } catch (err) {
      alert(err.message || 'Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { profile, todayBookings = [], pendingRequests = [], activeBookings = [], metrics = {} } = dashboardData || {};

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hub Welcome & Status */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">Service Provider Hub</span>
              {profile?.verificationStatus === 'approved' ? (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Partner
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200">
                  Verification Pending
                </span>
              )}
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">{profile?.businessName || user?.fullName}</h1>
            <p className="text-xs text-slate-500 mt-0.5">Madurai, Tamil Nadu • 15 km Doorstep Radius</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/provider/services"
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs transition-all flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-purple-600" />
              <span>Manage Services</span>
            </Link>
            <Link
              to="/provider/earnings"
              className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-sm flex items-center gap-1.5"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Earnings Ledger</span>
            </Link>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Today's Jobs</span>
            <span className="text-2xl font-black text-slate-900">{todayBookings.length}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Pending Requests</span>
            <span className="text-2xl font-black text-amber-600">{pendingRequests.length}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Total Net Earnings</span>
            <span className="text-2xl font-black text-emerald-600">{formatINR(metrics.totalEarningsPaise || 0)}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Completed Services</span>
            <span className="text-2xl font-black text-purple-600">{metrics.completedCount || 0}</span>
          </div>
        </div>

        {/* Pending Booking Requests Section */}
        {pendingRequests.length > 0 && (
          <div className="mb-10">
            <h2 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping"></span>
              New Booking Requests ({pendingRequests.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingRequests.map((b) => (
                <div key={b._id} className="bg-white p-6 rounded-2xl border-2 border-amber-300 shadow-md">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{b.customerId?.fullName}</h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-purple-600" />
                        {b.customerAddress?.locality}, Madurai
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">
                      {formatINR(b.pricing?.totalAmountPaise)}
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 mb-4 flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{b.scheduledDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{b.slotStartTime} - {b.slotEndTime}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusUpdate(b._id, 'rejected', { reason: 'Schedule conflict' })}
                      disabled={actionLoading}
                      className="w-1/2 py-2.5 rounded-xl border border-slate-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-all flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-4 h-4" />
                      Decline
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(b._id, 'accepted')}
                      disabled={actionLoading}
                      className="w-1/2 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Accept Booking
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Appointments with Step Advancements */}
        <div>
          <h2 className="text-base font-extrabold text-slate-900 mb-4">Active Appointments Schedule</h2>
          {activeBookings.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center">
              <p className="text-xs text-slate-500">No appointments currently in progress.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeBookings.map((b) => (
                <div key={b._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-bold text-slate-400">#{b.bookingNumber}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold uppercase">
                          {b.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{b.customerId?.fullName}</h3>
                      <p className="text-xs text-slate-500">{b.customerAddress?.addressLine1}, {b.customerAddress?.locality}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href={`tel:${b.customerId?.phone}`}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                        title="Call Customer"
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Actions according to current booking state */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 items-center">
                    {b.status === 'accepted' && (
                      <button
                        onClick={() => handleStatusUpdate(b._id, 'on_the_way')}
                        className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
                      >
                        Start Traveling to Customer Location →
                      </button>
                    )}

                    {b.status === 'on_the_way' && (
                      <button
                        onClick={() => handleStatusUpdate(b._id, 'arrived')}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                      >
                        I Have Arrived at Location →
                      </button>
                    )}

                    {b.status === 'arrived' && (
                      <div className="w-full flex flex-col sm:flex-row items-center gap-2">
                        <input
                          type="text"
                          maxLength={4}
                          placeholder="Enter 4-Digit Customer Start Code"
                          value={activeOtpBookingId === b._id ? startOtp : ''}
                          onChange={(e) => {
                            setActiveOtpBookingId(b._id);
                            setStartOtp(e.target.value);
                          }}
                          className="w-full sm:w-64 px-3 py-2 text-xs border border-slate-200 rounded-xl"
                        />
                        <button
                          onClick={() => handleStatusUpdate(b._id, 'in_progress', { startVerificationCode: startOtp })}
                          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          Verify Code & Start Service
                        </button>
                      </div>
                    )}

                    {b.status === 'in_progress' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStatusUpdate(b._id, 'completed')}
                          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                        >
                          Complete Service & Finalize Bill
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboardPage;
