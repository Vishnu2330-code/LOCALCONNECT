import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, ShieldCheck, Phone, MessageSquare, CreditCard, Star, AlertCircle, ArrowRight } from 'lucide-react';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

const steps = [
  { id: 'requested', label: 'Requested' },
  { id: 'accepted', label: 'Accepted' },
  { id: 'on_the_way', label: 'On The Way' },
  { id: 'arrived', label: 'Arrived' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
];

export const BookingTrackingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  // Review modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const fetchBooking = async () => {
    try {
      const res = await api.getBookingById(id);
      if (res.data) setBooking(res.data);
    } catch (err) {
      console.error('Failed to load booking:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooking();
    // Poll updates every 8 seconds for real-time tracking
    const interval = setInterval(fetchBooking, 8000);
    return () => clearInterval(interval);
  }, [id]);

  const handleQuotationDecision = async (quotationId, action) => {
    try {
      await api.client.post(`/bookings/quotations/${quotationId}/respond`, { action });
      await fetchBooking();
    } catch (err) {
      alert(err.message || 'Action failed');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.createReview(booking._id, {
        rating: reviewRating,
        reviewText,
      });
      setReviewSubmitted(true);
      setShowReviewModal(false);
      fetchBooking();
    } catch (err) {
      alert(err.message || 'Failed to submit review');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-500">Booking not found.</p>
      </div>
    );
  }

  const currentStepIndex = steps.findIndex((s) => s.id === booking.status);

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold text-slate-400">#{booking.bookingNumber}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-bold uppercase">
                {booking.status.replace(/_/g, ' ')}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">{booking.serviceId?.name}</h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={`/customer/chat`}
              className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat with Tech</span>
            </Link>
            {booking.paymentStatus === 'unpaid' && (
              <Link
                to={`/customer/payment/${booking._id}`}
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
              >
                <CreditCard className="w-4 h-4" />
                <span>Pay {formatINR(booking.pricing.totalAmountPaise)}</span>
              </Link>
            )}
          </div>
        </div>

        {/* 6-Step Status Progress Tracker */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">Live Service Progress</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {steps.map((st, idx) => {
              const isPast = idx <= currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div
                  key={st.id}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    isCurrent
                      ? 'bg-purple-600 text-white border-purple-600 shadow-md ring-2 ring-purple-600/20'
                      : isPast
                      ? 'bg-purple-50/70 border-purple-200 text-purple-800'
                      : 'bg-slate-50 border-slate-100 text-slate-400'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full mx-auto mb-1.5 flex items-center justify-center text-xs font-black ${
                      isCurrent
                        ? 'bg-white text-purple-600'
                        : isPast
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span className="text-[11px] font-bold block">{st.label}</span>
                </div>
              );
            })}
          </div>

          {/* Start Verification Code Display */}
          {['on_the_way', 'arrived'].includes(booking.status) && booking.startVerificationCode && (
            <div className="mt-8 p-6 bg-gradient-to-r from-purple-900 to-indigo-900 rounded-2xl text-white text-center shadow-lg">
              <span className="text-xs uppercase font-semibold text-purple-200 block mb-1">
                Share this 4-Digit Service Start OTP with your Technician upon arrival:
              </span>
              <span className="text-4xl font-black tracking-widest text-emerald-400 font-mono">
                {booking.startVerificationCode}
              </span>
              <p className="text-[11px] text-slate-300 mt-2">
                This verification protects your service start and guarantees safety.
              </p>
            </div>
          )}
        </div>

        {/* Quotations Alert (If any) */}
        {booking.quotations?.some((q) => q.status === 'pending') && (
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 mb-6">
            <h3 className="text-sm font-bold text-amber-900 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-700" />
              Additional Work Quotation Submitted
            </h3>
            {booking.quotations
              .filter((q) => q.status === 'pending')
              .map((q) => (
                <div key={q._id} className="bg-white p-4 rounded-xl border border-amber-200 mt-2">
                  <h4 className="text-xs font-bold text-slate-900">{q.title}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{q.description}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-900">
                      Total: {formatINR(q.totalPaise)}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleQuotationDecision(q._id, 'reject')}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        Decline
                      </button>
                      <button
                        onClick={() => handleQuotationDecision(q._id, 'accept')}
                        className="px-4 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-bold hover:bg-purple-700"
                      >
                        Approve & Add to Bill
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}

        {/* Appointment & Provider Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Assigned Professional</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
                {booking.providerId?.fullName?.charAt(0) || 'P'}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{booking.providerId?.fullName}</p>
                <p className="text-xs text-slate-500">{booking.providerId?.phone}</p>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Madurai Partner
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Service Location</h3>
            <p className="text-xs font-bold text-slate-800">{booking.customerAddress?.addressLine1}</p>
            <p className="text-xs text-slate-600">
              {booking.customerAddress?.locality}, Madurai - {booking.customerAddress?.pincode}
            </p>
            <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-xs">
              <span className="text-slate-400">Total Payable:</span>
              <span className="font-extrabold text-slate-900">{formatINR(booking.pricing?.totalAmountPaise)}</span>
            </div>
          </div>
        </div>

        {/* Completed Service Review CTA */}
        {booking.status === 'completed' && !reviewSubmitted && (
          <div className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-2xl border border-purple-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-purple-900">How was your service experience?</h3>
              <p className="text-xs text-purple-700 mt-0.5">
                Leave a rating and review to support your local technician in Madurai.
              </p>
            </div>
            <button
              onClick={() => setShowReviewModal(true)}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-sm flex items-center gap-1.5 shrink-0"
            >
              <Star className="w-4 h-4 fill-white" />
              <span>Submit Review</span>
            </button>
          </div>
        )}

        {/* Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Rate Your Experience</h3>
              <p className="text-xs text-slate-600 mb-4">
                Rate your service by {booking.providerId?.fullName}
              </p>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="flex gap-2 justify-center py-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Review</label>
                  <textarea
                    rows={3}
                    required
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Describe the technician's punctuality, quality, and service..."
                    className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-600"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingTrackingPage;
