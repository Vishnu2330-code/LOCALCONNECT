import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '@localconnect/api-client';
import { useAuthStore } from '../store/useAuthStore';
import { formatINR, calculateBookingTotal, INITIAL_CITY } from '@localconnect/shared';

export const BookingPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const [service, setService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  });
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [locality, setLocality] = useState('KK Nagar');
  const [addressLine1, setAddressLine1] = useState('12, KK Nagar Main Road');
  const [landmark, setLandmark] = useState('Near District Court');
  const [pincode, setPincode] = useState('625020');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('razorpay_upi');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // 1. Fetch Service Details
  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.getServiceById(serviceId);
        if (res.data) setService(res.data);
      } catch (err) {
        console.error('Failed to load service:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [serviceId]);

  // 2. Fetch Availability Slots whenever selectedDate or Service changes
  useEffect(() => {
    if (!service) return;
    const fetchSlots = async () => {
      try {
        const res = await api.getProviderAvailability(service.providerId._id, selectedDate);
        if (res.data?.slots) {
          setSlots(res.data.slots);
          const firstAvailable = res.data.slots.find((s) => s.isAvailable);
          if (firstAvailable) setSelectedSlot(firstAvailable);
        }
      } catch (err) {
        console.error('Failed to load slots:', err);
      }
    };
    fetchSlots();
  }, [service, selectedDate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Service not found.</p>
      </div>
    );
  }

  // Calculate prices
  const pricing = calculateBookingTotal({
    baseChargePaise: service.basePricePaise,
    visitChargePaise: service.visitChargePaise || 0,
    platformFeePaise: 2900,
  });

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!isAuthenticated) {
      navigate('/customer/login?redirect=' + encodeURIComponent(window.location.pathname));
      return;
    }

    if (!selectedSlot) {
      setErrorMessage('Please choose an available appointment time slot.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.createBooking({
        serviceId: service._id,
        providerId: service.providerId._id,
        scheduledDate: selectedDate,
        slotStartTime: selectedSlot.startTime,
        slotEndTime: selectedSlot.endTime,
        customerAddress: {
          addressLine1,
          landmark,
          locality,
          city: 'Madurai',
          pincode,
          coordinates: INITIAL_CITY.coordinates,
        },
        customerNotes: notes,
        paymentMethod,
      });

      if (res.data?._id) {
        // Successfully created! Navigate to tracking / payment
        navigate(`/customer/tracking/${res.data._id}`);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Failed to place booking. Please select another slot.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Book Appointment</h1>
          <p className="text-sm text-slate-600 mt-1">
            Certified service by <span className="font-semibold text-purple-600">{service.providerId?.fullName}</span> in Madurai.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleBookingSubmit} className="space-y-8">
          {/* Step 1: Date & Slot Selection */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              1. Choose Date & Time Slot
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Scheduled Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">Available Slots in Madurai</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {slots.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={!s.isAvailable}
                    onClick={() => setSelectedSlot(s)}
                    className={`p-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                      !s.isAvailable
                        ? 'opacity-40 bg-slate-100 border-slate-200 cursor-not-allowed text-slate-400'
                        : selectedSlot?.startTime === s.startTime
                        ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                        : 'bg-white hover:bg-purple-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{s.startTime} - {s.endTime}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 2: Address Information */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-600" />
              2. Service Location in Madurai
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Locality</label>
                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                >
                  {INITIAL_CITY.localities.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Pincode</label>
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">House / Flat / Street Address</label>
                <input
                  type="text"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Landmark (Optional)</label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Problem Notes (Optional)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Living room fan wobbling, capacitor needs check..."
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Transparent Pricing & Confirmation */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-600" />
              3. Transparent Price Breakdown
            </h2>

            <div className="space-y-2.5 text-xs text-slate-600 mb-6">
              <div className="flex justify-between">
                <span>Base Service Labor Charge</span>
                <span className="font-semibold text-slate-900">{formatINR(pricing.baseChargePaise)}</span>
              </div>
              {pricing.visitChargePaise > 0 && (
                <div className="flex justify-between">
                  <span>Doorstep Inspection Charge</span>
                  <span className="font-semibold text-slate-900">{formatINR(pricing.visitChargePaise)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Safety, Insurance & Platform Fee</span>
                <span className="font-semibold text-slate-900">{formatINR(pricing.platformFeePaise)}</span>
              </div>
              <div className="pt-3 border-t border-slate-100 flex justify-between text-sm font-extrabold text-slate-900">
                <span>Total Amount Payable</span>
                <span className="text-purple-600 text-lg">{formatINR(pricing.totalAmountPaise)}</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-700 mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay_upi')}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    paymentMethod === 'razorpay_upi'
                      ? 'bg-purple-50 border-purple-600 text-purple-700 ring-2 ring-purple-600/20'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Pay Online (Razorpay / UPI)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash_after_service')}
                  className={`p-3 rounded-xl text-xs font-bold border transition-all text-left ${
                    paymentMethod === 'cash_after_service'
                      ? 'bg-purple-50 border-purple-600 text-purple-700 ring-2 ring-purple-600/20'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Cash on Service Completion
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              {submitting ? 'Reserving Appointment...' : 'Confirm Appointment Booking'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
