import React, { useEffect, useState } from 'react';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

export const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.getAdminBookings();
        if (res.data) setBookings(res.data);
      } catch (err) {
        console.error('Failed to load admin bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Platform Bookings Oversight</h1>
        <p className="text-xs text-slate-400 mt-1">Audit appointments, service categories, and settlements</p>
      </div>

      <div className="bg-adminSurface rounded-2xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th className="p-4">Reference</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Technician</th>
              <th className="p-4">Service</th>
              <th className="p-4">Scheduled</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {bookings.map((b) => (
              <tr key={b._id} className="hover:bg-slate-800/40 transition-colors">
                <td className="p-4 font-mono font-bold text-purple-400">#{b.bookingNumber}</td>
                <td className="p-4 font-semibold text-white">{b.customerId?.fullName}</td>
                <td className="p-4">{b.providerId?.fullName}</td>
                <td className="p-4">{b.serviceId?.name || b.categorySlug}</td>
                <td className="p-4">{b.scheduledDate} ({b.slotStartTime})</td>
                <td className="p-4 font-bold text-emerald-400">{formatINR(b.pricing?.totalAmountPaise || 0)}</td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-800 text-purple-300 border border-slate-700">
                    {b.status.replace(/_/g, ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookingsPage;
