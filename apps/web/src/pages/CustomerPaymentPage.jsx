import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CreditCard, CheckCircle2, ShieldCheck, ArrowRight, Download, Receipt, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import api from '@localconnect/api-client';
import { formatINR } from '@localconnect/shared';

export const CustomerPaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentRecord, setPaymentRecord] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await api.getBookingById(bookingId);
        if (res.data) {
          setBooking(res.data);
          if (res.data.paymentStatus === 'paid') {
            setPaymentSuccess(true);
          }
        }
      } catch (err) {
        console.error('Failed to load booking for payment:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  const handleRazorpayPayment = async () => {
    setProcessing(true);
    setErrorMessage('');

    try {
      // 1. Request Order ID from backend
      const orderRes = await api.createPaymentOrder(booking._id, 'razorpay_upi');
      const orderData = orderRes.data;

      // Check if standard Razorpay window is loaded
      if (typeof window !== 'undefined' && window.Razorpay && !orderData.isSandbox) {
        const options = {
          key: 'rzp_test_LOCALCONNECT2026',
          amount: orderData.amountPaise,
          currency: 'INR',
          name: 'LOCALCONNECT',
          description: `Payment for Booking #${booking.bookingNumber}`,
          order_id: orderData.orderId,
          handler: async function (response) {
            // 2. Verify Signature on backend
            const verifyRes = await api.verifyPayment({
              bookingId: booking._id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              method: 'razorpay_upi',
            });

            if (verifyRes.success) {
              setPaymentSuccess(true);
              setPaymentRecord(verifyRes.data?.payment);
              confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
            }
          },
          prefill: {
            name: booking.customerId?.fullName || 'Customer',
            email: booking.customerId?.email || 'customer@example.com',
          },
          theme: { color: '#6C4CF1' },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        setProcessing(false);
      } else {
        // Development Sandbox Simulation
        console.log('[Payment Sandbox] Simulating verified payment confirmation...');
        const verifyRes = await api.verifyPayment({
          bookingId: booking._id,
          razorpayOrderId: orderData.orderId,
          razorpayPaymentId: `pay_mock_${Date.now()}`,
          razorpaySignature: 'mock_sig_sandbox_verified',
          method: 'razorpay_upi',
        });

        if (verifyRes.success) {
          setPaymentSuccess(true);
          setPaymentRecord(verifyRes.data?.payment);
          confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
        }
        setProcessing(false);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Payment initiation failed.');
      setProcessing(false);
    }
  };

  const handleCashPayment = async () => {
    setProcessing(true);
    try {
      await api.createPaymentOrder(booking._id, 'cash_after_service');
      alert('Cash payment confirmed! You can pay cash directly to the technician after service completion.');
      navigate(`/customer/tracking/${booking._id}`);
    } catch (err) {
      alert(err.message || 'Failed to select cash payment.');
    } finally {
      setProcessing(false);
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

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-slate-900">Payment & Invoicing</h1>
          <p className="text-xs text-slate-600 mt-0.5">Booking #{booking.bookingNumber}</p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{errorMessage}</span>
          </div>
        )}

        {paymentSuccess ? (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">Payment Successful!</h2>
              <p className="text-xs text-slate-600 mt-1">
                Your payment of {formatINR(booking.pricing.totalAmountPaise)} has been securely verified.
              </p>
            </div>

            {/* Receipt Box */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-left text-xs space-y-2.5">
              <div className="flex justify-between text-slate-500">
                <span>Receipt Number:</span>
                <span className="font-mono font-bold text-slate-800">
                  {paymentRecord?.receiptNumber || 'RCP-VERIFIED-2026'}
                </span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Date & Time:</span>
                <span className="text-slate-800">{new Date().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Technician:</span>
                <span className="text-slate-800 font-semibold">{booking.providerId?.fullName}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-extrabold text-slate-900">
                <span>Amount Paid:</span>
                <span className="text-emerald-600">{formatINR(booking.pricing.totalAmountPaise)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="w-full py-3 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Print / Download Receipt</span>
              </button>
              <Link
                to={`/customer/tracking/${booking._id}`}
                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>Back to Booking Tracker</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-1">{booking.serviceId?.name}</h2>
              <p className="text-xs text-slate-500">Technician: {booking.providerId?.fullName}</p>
            </div>

            {/* Bill Summary */}
            <div className="space-y-2.5 text-xs text-slate-600 border-y border-slate-100 py-4">
              <div className="flex justify-between">
                <span>Base Service Charge</span>
                <span className="font-semibold text-slate-900">{formatINR(booking.pricing.baseChargePaise)}</span>
              </div>
              {booking.pricing.visitChargePaise > 0 && (
                <div className="flex justify-between">
                  <span>Visit / Inspection Charge</span>
                  <span className="font-semibold text-slate-900">{formatINR(booking.pricing.visitChargePaise)}</span>
                </div>
              )}
              {booking.pricing.additionalQuotationsPaise > 0 && (
                <div className="flex justify-between text-purple-600">
                  <span>Approved Additional Work</span>
                  <span className="font-semibold">{formatINR(booking.pricing.additionalQuotationsPaise)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Safety & Platform Fee</span>
                <span className="font-semibold text-slate-900">{formatINR(booking.pricing.platformFeePaise)}</span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex justify-between text-base font-extrabold text-slate-900">
                <span>Total Payable Amount</span>
                <span className="text-purple-600">{formatINR(booking.pricing.totalAmountPaise)}</span>
              </div>
            </div>

            {/* Payment CTAs */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                disabled={processing}
                onClick={handleRazorpayPayment}
                className="w-full py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {processing ? 'Connecting Gateway...' : `Pay ${formatINR(booking.pricing.totalAmountPaise)} via Razorpay`}
                </span>
              </button>

              <button
                type="button"
                disabled={processing}
                onClick={handleCashPayment}
                className="w-full py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-all text-center"
              >
                Pay Cash on Service Completion
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>100% Encrypted Payment with Razorpay</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerPaymentPage;
