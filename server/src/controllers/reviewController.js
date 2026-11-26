import { Review } from '../models/Review.js';
import { Booking } from '../models/Booking.js';
import { ProviderProfile } from '../models/ProviderProfile.js';

export const createReview = async (req, res, next) => {
  try {
    const { id } = req.params; // bookingId
    const { rating, reviewText, photos } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Reviews can only be submitted for completed services',
      });
    }

    if (booking.customerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Only the customer of this booking can submit a review',
      });
    }

    const existingReview = await Review.findOne({ bookingId: id });
    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'A review has already been submitted for this booking',
      });
    }

    const review = await Review.create({
      bookingId: id,
      providerId: booking.providerId,
      customerId: req.user._id,
      rating: Number(rating),
      reviewText,
      photos: photos || [],
    });

    // Update provider profile average rating atomically
    const allProviderReviews = await Review.find({ providerId: booking.providerId });
    const count = allProviderReviews.length;
    const avg = allProviderReviews.reduce((sum, r) => sum + r.rating, 0) / count;

    await ProviderProfile.findOneAndUpdate(
      { userId: booking.providerId },
      {
        ratingAvg: Number(avg.toFixed(1)),
        ratingCount: count,
      }
    );

    res.status(201).json({
      success: true,
      message: 'Thank you for your rating and review!',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

export const getProviderReviews = async (req, res, next) => {
  try {
    const { id } = req.params; // providerId or profileId
    let providerUserId = id;

    const profile = await ProviderProfile.findById(id);
    if (profile) providerUserId = profile.userId;

    const reviews = await Review.find({ providerId: providerUserId, isFlagged: false })
      .populate('customerId', 'fullName avatarUrl')
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

export const respondReview = async (req, res, next) => {
  try {
    const { id } = req.params; // reviewId
    const { responseText } = req.body;

    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    if (review.providerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    review.providerResponse = responseText;
    review.providerRespondedAt = new Date();
    await review.save();

    res.json({
      success: true,
      message: 'Response posted successfully',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};
