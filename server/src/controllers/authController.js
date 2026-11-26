import { User } from '../models/User.js';
import { ProviderProfile } from '../models/ProviderProfile.js';
import { generateTokens, saveRefreshToken, rotateRefreshToken, revokeRefreshToken } from '../services/tokenService.js';

export const registerCustomer = async (req, res, next) => {
  try {
    const { fullName, email, phone, password, preferredLanguage } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'A user with this email or phone number already exists',
      });
    }

    const user = await User.create({
      fullName,
      email,
      phone,
      passwordHash: password,
      role: 'customer',
      preferredLanguage: preferredLanguage || 'en',
    });

    const tokens = generateTokens(user);
    await saveRefreshToken(user._id, tokens.tokenHash, tokens.expiresAt);

    res.status(201).json({
      success: true,
      message: 'Customer registered successfully',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
        },
        tokens: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const registerProvider = async (req, res, next) => {
  try {
    const { fullName, email, phone, password, businessName, category, experienceYears, city, preferredLanguage } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'A user with this email or phone number already exists',
      });
    }

    const user = await User.create({
      fullName,
      email,
      phone,
      passwordHash: password,
      role: 'provider',
      preferredLanguage: preferredLanguage || 'en',
    });

    const providerProfile = await ProviderProfile.create({
      userId: user._id,
      businessName,
      category,
      experienceYears: Number(experienceYears) || 1,
      city: city || 'Madurai',
      verificationStatus: 'submitted', // Under review initially
    });

    const tokens = generateTokens(user);
    await saveRefreshToken(user._id, tokens.tokenHash, tokens.expiresAt);

    res.status(201).json({
      success: true,
      message: 'Provider registered successfully. Application is under review.',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
        },
        providerProfile,
        tokens: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    const query = { email: email.toLowerCase() };
    if (role) query.role = role;

    const user = await User.findOne(query);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated. Please contact support.',
      });
    }

    let providerProfile = null;
    if (user.role === 'provider') {
      providerProfile = await ProviderProfile.findOne({ userId: user._id });
    }

    const tokens = generateTokens(user);
    await saveRefreshToken(user._id, tokens.tokenHash, tokens.expiresAt);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          providerProfile,
        },
        tokens: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase(), role: 'admin' });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized administrative access',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrator credentials',
      });
    }

    const tokens = generateTokens(user);
    await saveRefreshToken(user._id, tokens.tokenHash, tokens.expiresAt);

    res.json({
      success: true,
      message: 'Admin authorization successful',
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
        tokens: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token is required' });
    }

    const result = await rotateRefreshToken(refreshToken);
    res.json({
      success: true,
      message: 'Token refreshed',
      data: {
        accessToken: result.tokens.accessToken,
        refreshToken: result.tokens.refreshToken,
      },
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || 'Invalid refresh token',
    });
  }
};

export const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (req.user && refreshToken) {
      await revokeRefreshToken(req.user._id, refreshToken);
    }
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    let providerProfile = null;
    if (req.user.role === 'provider') {
      providerProfile = await ProviderProfile.findOne({ userId: req.user._id });
    }

    res.json({
      success: true,
      data: {
        user: req.user,
        providerProfile,
      },
    });
  } catch (error) {
    next(error);
  }
};
