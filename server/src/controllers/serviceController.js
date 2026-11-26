import { Category } from '../models/Category.js';
import { Service } from '../models/Service.js';
import { INITIAL_CATEGORIES } from '@localconnect/shared';

export const getCategories = async (req, res, next) => {
  try {
    let categories = await Category.find({ isActive: true }).sort({ displayOrder: 1 }).lean();

    // If categories table is not yet seeded, fallback to initial categories
    if (!categories || categories.length === 0) {
      categories = INITIAL_CATEGORIES.map((c) => ({
        ...c,
        slug: c.id,
      }));
    }

    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

export const getServices = async (req, res, next) => {
  try {
    const { category, providerId, search } = req.query;

    const filter = { isActive: true };
    if (category) filter.categorySlug = category;
    if (providerId) filter.providerId = providerId;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const services = await Service.find(filter)
      .populate('providerId', 'fullName avatarUrl phone')
      .lean();

    res.json({
      success: true,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id)
      .populate('providerId', 'fullName avatarUrl phone')
      .lean();

    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    res.json({
      success: true,
      data: service,
    });
  } catch (error) {
    next(error);
  }
};

export const createService = async (req, res, next) => {
  try {
    const {
      name,
      nameTa,
      categorySlug,
      description,
      descriptionTa,
      pricingType,
      basePricePaise,
      visitChargePaise,
      estimatedDurationMinutes,
      included,
      excluded,
    } = req.body;

    const service = await Service.create({
      providerId: req.user._id,
      name,
      nameTa: nameTa || '',
      categorySlug,
      description,
      descriptionTa: descriptionTa || '',
      pricingType: pricingType || 'fixed',
      basePricePaise,
      visitChargePaise: visitChargePaise || 0,
      estimatedDurationMinutes: estimatedDurationMinutes || 60,
      included: included || [],
      excluded: excluded || [],
    });

    res.status(201).json({
      success: true,
      message: 'Service listing created successfully',
      data: service,
    });
  } catch (error) {
    next(error);
  }
};
