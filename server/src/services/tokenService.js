import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import config from '../config/env.js';
import { User } from '../models/User.js';

export const hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

export const generateTokens = (user) => {
  const payload = {
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, config.jwtAccessSecret, {
    expiresIn: config.jwtAccessExpiry,
  });

  const rawRefreshToken = crypto.randomBytes(40).toString('hex');
  const tokenHash = hashToken(rawRefreshToken);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

  return {
    accessToken,
    refreshToken: rawRefreshToken,
    tokenHash,
    expiresAt,
  };
};

export const saveRefreshToken = async (userId, tokenHash, expiresAt) => {
  await User.findByIdAndUpdate(userId, {
    $push: {
      refreshTokens: {
        tokenHash,
        expiresAt,
        createdAt: new Date(),
      },
    },
  });
};

export const rotateRefreshToken = async (rawRefreshToken) => {
  const tokenHash = hashToken(rawRefreshToken);

  const user = await User.findOne({
    'refreshTokens.tokenHash': tokenHash,
  });

  if (!user || !user.isActive) {
    throw new Error('Invalid or revoked refresh token');
  }

  // Remove old token
  await User.findByIdAndUpdate(user._id, {
    $pull: { refreshTokens: { tokenHash } },
  });

  // Generate new tokens
  const tokens = generateTokens(user);
  await saveRefreshToken(user._id, tokens.tokenHash, tokens.expiresAt);

  return {
    user,
    tokens: {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    },
  };
};

export const revokeRefreshToken = async (userId, rawRefreshToken) => {
  if (!rawRefreshToken) return;
  const tokenHash = hashToken(rawRefreshToken);
  await User.findByIdAndUpdate(userId, {
    $pull: { refreshTokens: { tokenHash } },
  });
};
