import express from 'express';
import rateLimit from 'express-rate-limit';
import { getAllSeats, bookSeat, getUserBookings } from '../models/seat.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Rate limiting for booking endpoint
const bookingLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit each IP to 20 booking requests per windowMs
  message: 'Too many booking attempts, please try again later',
});

router.get('/seats', async (req, res) => {
  try {
    const seats = await getAllSeats(req.app.locals.pool);
    res.send(seats);
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Failed to fetch seats' });
  }
});

router.put(
  '/book/:id',
  bookingLimiter,
  authMiddleware,
  async (req, res) => {
    const id = req.params.id;
    const username = req.user.username;

    try {
      const result = await bookSeat(req.app.locals.pool, id, username);
      if (result.error) {
        return res.status(400).send({ error: result.error });
      }
      return res.send({
        message: 'Seat booked successfully.',
        seatId: id,
        bookedBy: username,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).send({ error: 'Booking failed.' });
    }
  }
);

// Legacy booking endpoint, also protected
router.put(
  '/:id/:name',
  bookingLimiter,
  authMiddleware,
  async (req, res) => {
    const id = req.params.id;
    const username = req.user.username;

    try {
      const result = await bookSeat(req.app.locals.pool, id, username);
      if (result.error) {
        return res.status(400).send({ error: result.error });
      }
      return res.send({
        message: 'Seat booked successfully.',
        seatId: id,
        bookedBy: username,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).send({ error: 'Booking failed.' });
    }
  }
);

router.get(
  '/bookings',
  authMiddleware,
  async (req, res) => {
    const username = req.user.username;
    try {
      const bookings = await getUserBookings(req.app.locals.pool, username);
      res.send(bookings);
    } catch (error) {
      console.error(error);
      res.status(500).send({ error: 'Failed to fetch bookings' });
    }
  }
);

export default router;
