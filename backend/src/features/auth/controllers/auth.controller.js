import * as authService from '../services/auth.service.js';
import { sendSuccess } from '../../../shared/response.formatter.js';

/**
 * Controller layer for Authentication & Authorization.
 * Handles HTTP request/response orchestration.
 */

// Helper to set the refresh token cookie
const setRefreshTokenCookie = (res, token) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: '/api/v1/auth'
  });
};

// Helper to disable caching for auth endpoints
const setNoCacheHeaders = (res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const { user, accessToken, rawRefreshToken } = await authService.loginUser(email, password);

    setNoCacheHeaders(res);
    setRefreshTokenCookie(res, rawRefreshToken);

    sendSuccess(res, 200, {
      accessToken,
      user
    });
  } catch (error) {
    next(error);
  }
};

export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.cookies;

    const { accessToken, rawRefreshToken, user } = await authService.refreshUserToken(refreshToken);

    setNoCacheHeaders(res);
    setRefreshTokenCookie(res, rawRefreshToken);

    sendSuccess(res, 200, {
      accessToken,
      user
    });
  } catch (error) {
    // If refresh fails, clear the cookie
    res.clearCookie('refreshToken', { path: '/api/v1/auth' });
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.cookies;

    await authService.logoutUser(refreshToken);

    setNoCacheHeaders(res);
    res.clearCookie('refreshToken', { path: '/api/v1/auth' });

    sendSuccess(res, 200, { message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    // req.user is set by the requireAuth middleware
    const user = await authService.getMyProfile(req.user.userId);

    setNoCacheHeaders(res);
    sendSuccess(res, 200, { user });
  } catch (error) {
    next(error);
  }
};
