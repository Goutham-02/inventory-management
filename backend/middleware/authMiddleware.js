import jwt from 'jsonwebtoken';
import { findUserById } from '../models/userModel.js';

export const AUTH_COOKIE_NAME = 'auth_token';

export function getJwtSecret() {
  return process.env.JWT_SECRET;
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const payload = jwt.verify(token, getJwtSecret());
    const user = await findUserById(payload.sub);
    if (!user) {
      return res.status(401).json({ error: 'Invalid session' });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
}
