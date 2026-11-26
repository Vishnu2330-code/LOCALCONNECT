import { createRazorpayOrder, verifyPaymentSignature, processSuccessfulPayment } from '../services/paymentService.js';
import { Booking } from '../models/Booking.js';
import { Payment } from '../models/Payment.js';

export const createOrder = async (req, res, next) => {
  try {
    const { bookingId, method = 'razorpay_upi' } = req.body;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.paymentStatus === 'paid') {
      return res.status(400).json({ success: false, message: 'This booking has already been paid for' });
    }

    // Handle Cash After Service option directly
    if (method === 'cash_after_service') {
      booking.paymentMethod = 'cash_after_service';
      booking.statusHistory.push({
        status: booking.status,
        notes: 'Customer selected Cash on Service completion',
      });
      await booking.save();

      return res.json({
        success: true,
        message: 'Cash payment on service confirmed',
        data: {
          isCash: true,
          booking,
        },
      });
    }

    const orderData = await createRazorpayOrder(booking._id, booking.pricing.totalAmountPaise);

    res.json({
      success: true,
      message: 'Razorpay order created successfully',
      data: {
        orderId: orderData.orderId,
        amountPaise: orderData.amount,
        currency: orderData.currency,
        isSandbox: orderData.isSandbox,
        bookingId: booking._id,
        bookingNumber: booking.bookingNumber,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature, method } = req.body;

    const isValid = verifyPaymentSignature(razorpayOrderId, razorpayPaymentId, razorpaySignature);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Razorpay payment signature',
      });
    }

    const result = await processSuccessfulPayment({
      bookingId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      method: method || 'razorpay_upi',
    });

    if (req.io) {
      req.io.to(`booking:${bookingId}`).emit('payment:updated', {
        bookingId,
        paymentStatus: 'paid',
        paymentId: result.payment._id,
      });
    }

    res.json({
      success: true,
      message: 'Payment verified and confirmed successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getReceipt = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payment = await Payment.findById(id)
      .populate('bookingId')
      .populate('customerId', 'fullName phone email')
      .populate('providerId', 'fullName phone')
      .lean();

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment record not found' });
    }

    res.json({
      success: true,
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};
