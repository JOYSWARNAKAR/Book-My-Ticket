import express from 'express';
import rateLimit from 'express-rate-limit';
import { registerUser, authenticateUser } from '../models/user.js';
import { createAuthToken } from '../utils/auth.js';

const router = express.Router();

// Rate limiting for auth endpoints (stricter limits)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many auth attempts, please try again later',
});

router.post('/register', authLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res
      .status(400)
      .send({ error: 'Username and password are required.' });
  }

  if (password.length < 6) {
    return res
      .status(400)
      .send({ error: 'Password must be at least 6 characters.' });
  }

  try {
    const result = await registerUser(username, password);
    return res.status(201).send(result);
  } catch (error) {
    return res.status(409).send({ error: error.message });
  }
});

router.post('/login', authLimiter, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res
      .status(400)
      .send({ error: 'Username and password are required.' });
  }

  try {
    await authenticateUser(username, password);
    const token = createAuthToken(username);
    return res.send({ token, username });
  } catch (error) {
    return res.status(401).send({ error: error.message });
  }
});

export default router;
