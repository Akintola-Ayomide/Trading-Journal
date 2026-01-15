# Trader's Edge API Documentation

## Setup Instructions

### Backend Setup

1. Navigate to the `/server` directory
2. Copy `.env.example` to `.env` and update with your configuration:
   \`\`\`
   DATABASE_URL="postgresql://user:password@localhost:5432/traders_edge"
   JWT_SECRET="your-super-secret-jwt-key-change-this"
   OPENAI_API_KEY="sk-..."
   PORT=5000
   \`\`\`
3. Install dependencies: `npm install`
4. Run migrations: `npm run prisma:migrate`
5. Start the server: `npm run dev`

### Frontend Setup

1. Create a `.env.local` file in the root directory:
   \`\`\`
   NEXT_PUBLIC_API_URL="http://localhost:5000/api"
   \`\`\`
2. Install dependencies: `npm install`
3. Start the frontend: `npm run dev`

---

## API Endpoints

### Authentication

#### Register
- **POST** `/api/auth/register`
- **Body:**
  \`\`\`json
  {
    "email": "user@example.com",
    "username": "trader123",
    "password": "securepassword"
  }
  \`\`\`
- **Response:**
  \`\`\`json
  {
    "user": {
      "id": "user_id",
      "email": "user@example.com",
      "username": "trader123"
    },
    "token": "jwt_token"
  }
  \`\`\`

#### Login
- **POST** `/api/auth/login`
- **Body:**
  \`\`\`json
  {
    "email": "user@example.com",
    "password": "securepassword"
  }
  \`\`\`
- **Response:** Same as Register

---

### Trades

All trade endpoints require authentication. Include header: `Authorization: Bearer {token}`

#### Get All Trades
- **GET** `/api/trades`
- **Response:**
  \`\`\`json
  [
    {
      "id": "trade_id",
      "userId": "user_id",
      "asset": "BTC/USD",
      "entry": 43500,
      "exit": 44200,
      "type": "long",
      "emotion": "confident",
      "notes": "Strong entry signal",
      "profitLoss": 700,
      "status": "closed",
      "createdAt": "2025-11-07T10:30:00Z",
      "updatedAt": "2025-11-07T10:30:00Z"
    }
  ]
  \`\`\`

#### Create Trade
- **POST** `/api/trades`
- **Body:**
  \`\`\`json
  {
    "asset": "BTC/USD",
    "entry": 43500,
    "exit": 44200,
    "type": "long",
    "emotion": "confident",
    "notes": "Strong entry signal"
  }
  \`\`\`
- **Response:** Trade object (see Get All Trades)

#### Get Trade Statistics
- **GET** `/api/trades/stats/summary`
- **Response:**
  \`\`\`json
  {
    "totalTrades": 47,
    "winningTrades": 29,
    "losingTrades": 18,
    "winRate": "61.70",
    "totalProfitLoss": "4250.00",
    "avgWin": "146.55",
    "avgLoss": "-50.00"
  }
  \`\`\`

#### Get Single Trade
- **GET** `/api/trades/{id}`
- **Response:** Trade object

#### Update Trade
- **PUT** `/api/trades/{id}`
- **Body:** Any fields you want to update
- **Response:** Updated trade object

#### Delete Trade
- **DELETE** `/api/trades/{id}`
- **Response:**
  \`\`\`json
  {
    "message": "Trade deleted"
  }
  \`\`\`

---

### Insights

All insight endpoints require authentication.

#### Get All Insights
- **GET** `/api/insights`
- **Response:**
  \`\`\`json
  [
    {
      "id": "insight_id",
      "userId": "user_id",
      "type": "pattern",
      "content": "You tend to lose when trading EUR/USD with high emotions...",
      "createdAt": "2025-11-07T10:30:00Z"
    }
  ]
  \`\`\`

#### Generate AI Insights
- **POST** `/api/insights/generate`
- **Description:** Analyzes last 20 trades and generates pattern analysis, emotional impact analysis, and recommendations using OpenAI
- **Response:**
  \`\`\`json
  {
    "patterns": {
      "id": "insight_id",
      "type": "pattern",
      "content": "Analysis of trading patterns..."
    },
    "emotionAnalysis": {
      "id": "insight_id",
      "type": "emotion_analysis",
      "content": "Emotional impact analysis..."
    },
    "recommendations": {
      "id": "insight_id",
      "type": "recommendation",
      "content": "Trading recommendations..."
    }
  }
  \`\`\`

---

## Frontend Integration

The frontend uses the `lib/api.ts` utility to make API calls:

\`\`\`typescript
import { api } from "@/lib/api"

// Login
const { user, token } = await api.auth.login("user@example.com", "password")
localStorage.setItem("authToken", token)

// Log a trade
await api.trades.create({
  asset: "BTC/USD",
  entry: 43500,
  exit: 44200,
  type: "long",
  emotion: "confident",
  notes: "Good setup"
})

// Get stats
const stats = await api.trades.getStats()

// Generate insights
await api.insights.generate()
const insights = await api.insights.getAll()
\`\`\`

---

## Error Handling

All errors follow this format:

\`\`\`json
{
  "error": "Error message"
}
\`\`\`

Common status codes:
- `200` - Success
- `201` - Resource created
- `400` - Bad request
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (invalid token)
- `404` - Not found
- `500` - Server error

---

## Database Schema

### User
- `id` (String): Unique identifier
- `email` (String): User email
- `password` (String): Hashed password
- `username` (String): Unique username
- `createdAt` (DateTime): Account creation date
- `updatedAt` (DateTime): Last update date

### Trade
- `id` (String): Unique identifier
- `userId` (String): Reference to User
- `asset` (String): Trading asset (e.g., "BTC/USD")
- `entry` (Float): Entry price
- `exit` (Float): Exit price
- `type` (String): "long" or "short"
- `emotion` (String): Emotional tag during trade
- `notes` (String): Trade notes
- `profitLoss` (Float): Calculated P/L
- `status` (String): "open" or "closed"
- `createdAt` (DateTime): Trade creation date
- `updatedAt` (DateTime): Last update date

### Insight
- `id` (String): Unique identifier
- `userId` (String): Reference to User
- `type` (String): "pattern", "emotion_analysis", or "recommendation"
- `content` (String): Insight content
- `createdAt` (DateTime): Insight creation date
