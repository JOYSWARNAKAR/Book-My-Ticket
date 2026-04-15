import express from 'express';
import pg from 'pg';
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import seatsRoutes from './routes/seats.js';
import moviesRoutes from './routes/movies.js';

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));

const port = process.env.PORT || 8080;

const pool = new pg.Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5433,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'sql_class_2_db',
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 0,
});

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting - General
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later',
});

// Rate limiting - Auth endpoints (stricter)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: 'Too many auth attempts, please try again later',
});

app.use(cors());
app.use(express.json());
app.use(generalLimiter);

// Store shared state
app.locals.pool = pool;

// Routes
app.use('/', authRoutes);
app.use('/', seatsRoutes);
app.use('/', moviesRoutes);

// Serve static files
app.use(express.static(__dirname + '/../public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/../public/index.html');
});

app.listen(port, () => console.log('Server starting on port: ' + port));
