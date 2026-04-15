import { verifyAuthToken } from '../utils/auth.js';

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();

  if (!token) {
    return res.status(401).send({ error: 'Unauthorized: token required' });
  }

  const decoded = verifyAuthToken(token);
  if (!decoded) {
    return res.status(401).send({ error: 'Unauthorized: invalid or expired token' });
  }

  req.user = decoded;
  next();
}
