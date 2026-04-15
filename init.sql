-- Create seats table
CREATE TABLE IF NOT EXISTS seats (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255),
    isbooked INT DEFAULT 0
);

-- Insert 20 seats
INSERT INTO seats (isbooked)
SELECT 0 FROM generate_series(1, 20);

-- Create users table (if you want to persist auth instead of in-memory)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create bookings table (optional: to track booking history)
CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    seat_id INT REFERENCES seats(id),
    booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);