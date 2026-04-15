import express from 'express';

const router = express.Router();

const movies = [
  {
    id: 1,
    title: 'Dhurandhar The Revenge',
    duration: '2h 15m',
    genre: 'Action / Comedy',
    description: 'A high-energy chase for justice with a dash of masala humor.',
  },
];

router.get('/movies', (req, res) => {
  res.send(movies);
});

export default router;
