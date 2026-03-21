# 📈 Trader's Edge

Trader's Edge is a professional, full-stack trading journal application designed to help traders track their performance, manage their psychology, and leverage AI to uncover hidden patterns in their trading behavior.

Built as a **Turborepo monorepo**, it features a modern **Next.js 15** frontend and a robust **NestJS 10** backend, providing a seamless and high-performance experience for forex, crypto, and synthetic traders.

---

## 🌟 Key Features

### 🔐 Secure Authentication
- **JWT-based Security**: Professional authentication flow using JSON Web Tokens.
- **HttpOnly Cookies**: Enhanced security against XSS attacks by storing tokens in server-side cookies.
- **Protected Sessions**: Secure session management with CSRF protection (SameSite cookies).

### 📓 Advanced Trade Logging
- **Detailed Tracking**: Log assets, entry/exit prices, trade types (Long/Short), and more.
- **P/L Calculation**: Automatic profit/loss calculation based on trade type and price movement.
- **Emotional Intelligence**: Tag trades with emotional markers (e.g., Confident, Revenge, Fear) to track psychological impact.
- **Note Taking**: Add contextual notes to every trade for future review.

### 📊 Performance Analytics
- **Summary Dashboard**: Real-time stats for Win Rate, Net P/L, Average Win/Loss, and more.
- **Interactive Charts**: Visualize trade distribution by day and asset allocation.
- **Export Capabilities**: Export your entire trade history to CSV for deep analysis in Excel or Google Sheets.

### 🤖 AI-Powered Insights
- **Pattern Identification**: AI analyzes your last 20 trades to find recurring winning and losing setups.
- **Psychological Analysis**: Correlates emotions with trading outcomes to highlight bias.
- **Actionable Recommendations**: Get 3 specific, data-driven suggestions from an AI "Trading Coach" to improve your edge.

---

## 🏗 System Architecture

The project is structured as a **Monorepo** using **Turborepo** for high-performance builds and shared configurations.

```text
trader-edge/
├── apps/
│   ├── web/             # Next.js 15 Frontend (React 19, Tailwind v4)
│   └── api/             # NestJS 10 Backend (Prisma, Passport JWT)
├── packages/
│   ├── typescript-config/ # Shared TS configurations
│   └── eslint-config/     # Shared ESlint configurations
├── turbo.json           # Turborepo pipeline configuration
└── package.json         # Workspace root
```

### 🔙 Backend (NestJS)
The backend follows a **Modular Architecture**, promoting separation of concerns and maintainability.
- **Auth Module**: Handles registration, login, and JWT strategy integration.
- **Trades Module**: Manages trade CRUD operations and statistical calculations.
- **Insights Module**: Integrates with OpenAI API for intelligent data analysis.
- **Prisma Module**: Provides a global, type-safe database client.

### 🔜 Frontend (Next.js)
The frontend leverages the **App Router** and **React Server Components** for optimal performance.
- **Modern UI**: Built with **Tailwind CSS v4** and **shadcn/ui** for a premium "dark-mode" look.
- **Client Components**: Interactive dashboards and real-time form validation using **React Hook Form** and **Zod**.
- **Unified API Client**: A central `lib/api.ts` utility that provides type-safe access to all backend resources.

---

## 🛠 Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework (FE)** | Next.js 15 (React 19) |
| **Framework (BE)** | NestJS 10 |
| **Styling** | Tailwind CSS v4, Lucide Icons |
| **UI Components** | Radix UI, shadcn/ui |
| **Database** | PostgreSQL with Prisma ORM |
| **Authentication** | Passport.js (JWT Strategy) |
| **AI Integration** | OpenAI GPT-4o-mini |
| **Build System** | Turborepo, npm Workspaces |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** >= 20.x
- **npm** >= 10.x
- **PostgreSQL** (Local or Cloud-based like Neon)

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/your-repo/trader-edge.git
cd trader-edge

# Install workspace dependencies
npm install

# Generate database client
npm run db:generate
```

### 3. Environment Setup
Create the following environment files based on the `.env.example` templates:

**`apps/web/.env.local`**
```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
```

**`apps/api/.env`**
```env
DATABASE_URL="postgresql://..."
FRONTEND_URL="http://localhost:3000"
JWT_SECRET="your-secure-random-string"
OPENAI_API_KEY="sk-..."
PORT=5000
NODE_ENV="development"
```

### 4. Database Setup
```bash
# Run migrations (local development)
npm run db:migrate
```

### 5. Running Development
```bash
# Run both frontend and backend in parallel
npm run dev
```

---

## 🔌 API Reference

### Authentication (`/api/auth`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/sign-up/email` | Registers a new user. |
| POST | `/sign-in/email` | Logins and sets HTTP-only cookie. |
| GET | `/get-session` | Returns current user profile (Protected). |
| POST | `/sign-out` | Clears the authentication cookie. |

### Trades (`/api/trades`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/` | Fetch all trades for the user. |
| POST | `/` | Log a new trade. |
| GET | `/stats/summary`| Fetch calculated summary statistics. |
| GET | `/:id` | Fetch specific trade details. |
| PUT | `/:id` | Update an existing trade. |
| DELETE | `/:id` | Remove a trade. |

### Insights (`/api/insights`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/` | Fetch all historic AI insights. |
| POST | `/generate` | Generate fresh insights using OpenAI GPT. |

---

## 🎨 Design System

Trader's Edge uses a curated **Dark Mode Aesthetics** system:
- **Primary Color**: `#00FF94` (Electric Mint)
- **Secondary Color**: `#6B5BFF` (Vivid Purple)
- **Background**: High-contrast dark backgrounds with glassmorphism effects.
- **Typography**: Inter (Sans-serif) for high readability in data-heavy screens.

---

## ☁️ Deployment (Railway)

Trader's Edge is configured for professional deployment on **Railway**, leveraging its monorepo support for unified management of the database, backend, and frontend.

### 1. Database (PostgreSQL)
1. In the Railway Dashboard, click **New -> Database -> Add PostgreSQL**.
2. Railway will automatically provision the database and provide a `DATABASE_URL` which can be shared across services.

### 2. Backend API (@trader-edge/api)
1. Click **New -> GitHub Repo** and select this repository.
2. In the service settings, rename it to `trader-edge-api`.
3. Set the following **Variables**:
    - `NODE_ENV`: `production`
    - `DATABASE_URL`: `${{Postgres.DATABASE_URL}}` (Railway handles this reference)
    - `JWT_SECRET`: (Generate a secure random string)
    - `FRONTEND_URL`: `${{trader-edge-web.RAILWAY_PUBLIC_DOMAIN}}`
    - `OPENAI_API_KEY`: (Your OpenAI API Key)
    - `PORT`: `5000`
4. Set the **Build & Deploy** settings:
    - **Root Directory**: Leave as `/`
    - **Build Command**: `npx turbo run build --filter=@trader-edge/api`
    - **Start Command**: `npm run db:deploy && npm run start:prod --workspace=@trader-edge/api`

### 3. Frontend Web (@trader-edge/web)
1. Click **New -> GitHub Repo** and select the same repository again.
2. In the service settings, rename it to `trader-edge-web`.
3. Set the following **Variables**:
    - `NEXT_PUBLIC_API_URL`: `${{trader-edge-api.RAILWAY_PUBLIC_DOMAIN}}/api`
4. Set the **Build & Deploy** settings:
    - **Root Directory**: Leave as `/`
    - **Build Command**: `npx turbo run build --filter=@trader-edge/web`
    - **Start Command**: `npm run start --workspace=@trader-edge/web`

---

Developed with ❤️ by Antigravity.

