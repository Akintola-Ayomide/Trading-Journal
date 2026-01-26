# Trader's Edge

Trader's Edge is a comprehensive trading journal and analytics platform designed to help traders track their performance and gain AI-driven insights.

## Project Structure

- **`/app`**: Next.js 16 Frontend application.
- **`/server`**: Node.js/Express Backend API.

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI, Radix UI
- **State Management**: React Hooks
- **Charts**: Recharts

### Backend
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Auth**: Better Auth

## Quick Start

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL Database

### 2. Backend Setup
Navigate to the server directory:
```bash
cd server
npm install
# Configure .env (see server/README.md)
npx prisma migrate dev
npm run dev
```

### 3. Frontend Setup
Navigate to the root directory (if not already there):
```bash
npm install
# Configure .env.local
# NEXT_PUBLIC_API_URL="http://localhost:5000/api"
npm run dev
```

The application will be available at `http://localhost:3000`.

## Features
- **Trade Journaling**: Log trades with entry/exit prices, emotions, and notes.
- **Analytics Dashboard**: View win rate, profit/loss, and performance charts.
- **AI Insights**: Get automated analysis of your trading patterns.
