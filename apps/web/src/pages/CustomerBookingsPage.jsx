import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

const statusColorMap = {
  requested: 'bg-amber-50 text-amber-700 border-amber-200',
  accepted: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  on_the_way: 'bg-sky-50 text-sky-700 border-sky-200',
  arrived: 'bg-purple-50 text-purple-700 border-purple-200',
  in_progress: 'bg-pink-50 text-pink-700 border-pink-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  rejected: 'bg-slate-100 text-slate-700 border-slate-300',
};

export const CustomerBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.getBookings({ role: 'customer' });
        if (res.data) setBookings(res.data);
      } catch (err) {
        console.error('Failed to load bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">My Appointments</h1>
            <p className="text-sm text-slate-600 mt-1">
              Track live service status, communicate with assigned technicians, and download receipts.
            </p>
          </div>
          <Link
            to="/services"
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition-all shadow-sm flex items-center gap-1.5"
          >
            <span>Book New Service</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-32 bg-slate-200 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200">
            <p className="text-sm text-slate-500 mb-4">You have no active or previous bookings.</p>
            <Link
              to="/services"
              className="inline-block px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs"
            >
              Explore Services in Madurai
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono font-bold text-slate-400">#{b.bookingNumber}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                        statusColorMap[b.status] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {b.status.replace(/_/g, ' ')}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        b.paymentStatus === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {b.paymentStatus}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    {b.serviceId?.name || 'Home Service'}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-600" />
                      <span>{b.scheduledDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-purple-600" />
                      <span>{b.slotStartTime} - {b.slotEndTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-purple-600" />
                      <span>{b.customerAddress?.locality || 'Madurai'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-semibold">Total Amount</span>
                    <span className="text-base font-extrabold text-slate-900">
                      {formatINR(b.pricing?.totalAmountPaise || 0)}
                    </span>
                  </div>

                  <Link
                    to={`/customer/tracking/${b._id}`}
                    className="px-4 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-600 text-purple-700 hover:text-white font-bold text-xs transition-all flex items-center gap-1.5"
                  >
                    <span>Track Status</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerBookingsPage;
