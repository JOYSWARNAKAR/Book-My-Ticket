# Book My Ticket

A simplified movie seat booking platform with authentication and protected booking flow.

## Project Structure

```
book-my-ticket/
├── src/
│   ├── server.js          # Main server entry point
│   ├── routes/
│   │   ├── auth.js        # Authentication routes (register/login)
│   │   ├── seats.js       # Seat booking routes
│   │   └── movies.js      # Movie metadata routes
│   ├── middleware/
│   │   └── auth.js        # Authentication middleware
│   ├── models/
│   │   ├── user.js        # User model (in-memory)
│   │   └── seat.js        # Seat model (database operations)
│   └── utils/
│       └── auth.js        # Auth utilities (hashing, tokens)
├── public/
│   └── index.html          # Frontend UI
├── package.json
└── README.md
```

## Features

- User registration (`POST /register`)
- User login (`POST /login`)
- Protected booking endpoints (`PUT /book/:id`, `PUT /:id/:name`)
- Seat status retrieval (`GET /seats`)
- Mock movie metadata (`GET /movies`)
- In-memory user store and auth token handling

## Setup

### Option 1: Using Docker (Recommended)

Prerequisites: Docker and Docker Compose installed

1. Build and start the containers:

```bash
docker-compose up --build
```

2. The application will be available at: `http://localhost:8080`

The PostgreSQL database will automatically initialize with the seats table and 20 seats.

To stop the containers:

```bash
docker-compose down
```

To remove all data (including the database volume):

```bash
docker-compose down -v
```

### Option 2: Local Setup (Without Docker)

1. Ensure PostgreSQL is running locally on port 5433

2. Create the database and tables manually, or use the `init.sql` file

3. Install dependencies:

```bash
npm install
```

4. Configure environment variables:

The repository includes multiple environment files for different purposes:

- **`.env.example`** - Template with commented setup options for reference
- **`.env`** - Your actual development configuration (already created with defaults)

To use Docker (already set up in `.env`):

```bash
npm run dev  # Start with nodemon
```

To use local PostgreSQL, edit `.env`:

```env
DB_HOST=localhost
DB_PORT=5433
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=sql_class_2_db
```

Then start:

```bash
npm run dev
```

## Available Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server with nodemon (auto-restart on changes)

## Environment Configuration

This project uses environment files for configuration management:

### File Structure:

| File | Purpose | Tracked? | Usage |
|------|---------|----------|-------|
| `.env` | **Actual configuration** with your development/deployment values | ❌ No | Used by the application at runtime |
| `.env.example` | **Template** with configuration options and helpful comments | ✅ Yes | Reference for setting up `.env` |
| `.env.sample` | **Alternative template** with sample values | ✅ Yes | Alternative reference template |

### How It Works:

1. **Development**: Copy `.env.example` or `.env.sample` to `.env` and update values
2. **Commit**: Only `.env.example` and `.env.sample` are committed to Git (not `.env`)
3. **Deployment**: Each environment (dev/staging/prod) has its own `.env` file

### Key Variables:

```env
# Database
DB_HOST=postgres          # 'postgres' for Docker, 'localhost' for local
DB_PORT=5432             # 5432 for Docker, 5433 for local PostgreSQL
DB_USER=postgres         # PostgreSQL username
DB_PASSWORD=postgres     # PostgreSQL password
DB_NAME=sql_class_2_db   # Database name

# Server
PORT=8080                # Application port
NODE_ENV=development     # Environment: development, staging, production

# Security
JWT_SECRET=my-secret-key # Secret key for JWT tokens
```

### Getting Started:

The `.env` file is already provided with Docker defaults. To use local PostgreSQL:

```bash
# Edit .env file and set:
DB_HOST=localhost
DB_PORT=5433
```

## Dependencies Added

### Production Dependencies:
- **bcrypt** - Secure password hashing
- **jsonwebtoken** - JWT token handling
- **dotenv** - Environment variable management
- **helmet** - Security headers for Express
- **express-rate-limit** - API rate limiting

### Development Dependencies:
- **nodemon** - Auto-restart server during development

## API Endpoints

- `POST /register`
  - Request body: `{ "username": "alice", "password": "secret" }`
- `POST /login`
  - Request body: `{ "username": "alice", "password": "secret" }`
  - Response contains `token`
- `GET /seats`
  - Returns all seats with booking state
- `PUT /book/:id`
  - Requires `Authorization: Bearer <token>` header
- `PUT /:id/:name`
  - Legacy booking endpoint, also protected by auth
- `GET /movies`
  - Returns mock movie metadata
- `GET /bookings`
  - Returns bookings for the logged-in user

## Notes

- The app uses mock auth storage in memory, so user registrations are lost on restart.
- Seat bookings are persisted in the PostgreSQL `seats` table.
- The frontend is optional but included and supports login/register flow.

## Docker Setup Details

### Services in docker-compose.yml:

1. **PostgreSQL Database** (`postgres` service):
   - Image: `postgres:16-alpine`
   - Port: `5433` (mapped from 5432)
   - Database: `sql_class_2_db`
   - Auto-initializes with `init.sql`
   - Data persisted in `postgres_data` volume

2. **Node.js Application** (`app` service):
   - Built from Dockerfile
   - Port: `8080`
   - Depends on PostgreSQL being healthy
   - Auto-restarts on code changes (via nodemon)
   - Source code mounted as volume

### Useful Docker Commands:

```bash
# Build and start in one command
docker-compose up --build

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# View logs for specific service
docker-compose logs -f app

# Stop containers
docker-compose stop

# Remove containers and volumes
docker-compose down -v

# Execute command in running container
docker-compose exec app npm run lint

# Restart a service
docker-compose restart postgres
```

### Accessing the Database from Outside Docker:

```bash
# Connect to PostgreSQL in Docker
psql -h localhost -p 5433 -U postgres -d sql_class_2_db

# Or using psql in the container
docker-compose exec postgres psql -U postgres -d sql_class_2_db
```
