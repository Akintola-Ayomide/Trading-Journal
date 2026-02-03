# Trader's Edge Backend - NestJS with Passport JWT

Backend API for Trader's Edge, built with NestJS framework and Passport JWT authentication.

## Migration from Express.js

This project has been refactored from Express.js to NestJS with the following major changes:

### Changes Summary:
1. **Framework**: Migrated from Express.js to NestJS
2. **Authentication**: Replaced Better Auth with Passport JWT (basic email/password authentication)
3. **Database**: Updated Prisma schema to support JWT authentication (removed Better Auth tables)
4. **Architecture**: Implemented modular NestJS architecture with proper separation of concerns

### New Architecture:

```
src/
├── auth/                    # Authentication module
│   ├── dto/                # Data Transfer Objects
│   ├── guards/             # JWT Auth Guard
│   ├── strategies/         # Passport JWT Strategy
│   ├── auth.controller.ts  # Auth endpoints
│   ├── auth.service.ts     # Auth business logic
│   └── auth.module.ts
├── trades/                  # Trades module
│   ├── dto/
│   ├── trades.controller.ts
│   ├── trades.service.ts
│   └── trades.module.ts
├── insights/                # AI Insights module
│   ├── insights.controller.ts
│   ├── insights.service.ts
│   └── insights.module.ts
├── prisma/                  # Database module
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── app.module.ts           # Root module
└── main.ts                 # Application entry point
```

## Tech Stack

- **Runtime**: Node.js
- **Framework**: NestJS 10.x
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Passport JWT
- **Validation**: class-validator, class-transformer
- **AI**: OpenAI API (for trade insights)

## Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="your-postgresql-connection-string"
PORT=5000
FRONTEND_URL="http://localhost:3000"
JWT_SECRET="your-secret-key-here"
NODE_ENV="development"
OPENAI_API_KEY="your-openai-api-key"
```

## Installation

```bash
# Install dependencies
npm install

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate
```

## Running the Application

```bash
# Development mode with hot-reload
npm run dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

## API Endpoints

### Authentication
- `POST /api/auth/sign-up/email` - Register new user
- `POST /api/auth/sign-in/email` - Login user
- `GET /api/auth/get-session` - Get current user session (protected)
- `POST /api/auth/sign-out` - Logout user

### Trades
All trade endpoints require authentication (JWT token in cookie):
- `GET /api/trades` - Get all trades for current user
- `POST /api/trades` - Create new trade
- `GET /api/trades/stats/summary` - Get trade statistics
- `GET /api/trades/:id` - Get specific trade
- `PUT /api/trades/:id` - Update trade
- `DELETE /api/trades/:id` - Delete trade

### Insights
- `GET /api/insights` - Get all insights (protected)
- `POST /api/insights/generate` - Generate AI insights from trades (protected)

## Authentication Flow

1. **Sign Up/Sign In**: User provides email and password
2. **JWT Token**: Server generates JWT token and stores it in HTTP-only cookie
3. **Protected Routes**: JWT token is extracted from cookie and validated
4. **Authorization**: User ID from JWT payload is used to fetch user-specific data

## Database Schema

### User
- id, email, password (hashed), name, timestamps

### Trade
- id, userId, asset, entry, exit, type, emotion, notes, profitLoss, status, timestamps

### Insight
- id, userId, type, content, createdAt

## Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens stored in HTTP-only cookies
- CORS configured for specific origins
- SameSite cookie attribute for CSRF protection
- Input validation with class-validator
- Global validation pipe

## Development Tools

```bash
# Open Prisma Studio
npm run prisma:studio

# Format code
npm run format

# Lint code
npm run lint
```

## Migration Notes for Frontend

The client application needs minimal changes:

1. **Authentication endpoints remain the same**:
   - `/api/auth/sign-up/email`
   - `/api/auth/sign-in/email`
   - `/api/auth/get-session`
   - `/api/auth/sign-out`

2. **Response format unchanged** - JWT token is still in cookie

3. **All other endpoints remain the same** - no breaking changes

## Deployment

The application can be deployed to any platform that supports Node.js:
- Railway
- Render
- Heroku
- AWS
- Vercel (with some configuration)

Remember to set environment variables on your hosting platform.

## Future Enhancements

- Email verification
- Password reset functionality
- Refresh token rotation
- Rate limiting
- API documentation with Swagger
- Unit and E2E tests
- Social authentication (Google, GitHub)
