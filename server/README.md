# Trader's Edge Backend

This is the backend API for the Trader's Edge application, built with Express, Prisma, and PostgreSQL.

## logic Structure

- **`src/controllers`**: Business logic and request handling.
- **`src/routes`**: Route definitions mapping to controllers.
- **`src/middleware`**: Express middleware (Auth, Error handling).
- **`src/validators`**: Zod schemas for input validation.
- **`src/lib`**: Shared utilities (Prisma client, Auth configuration).

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: Better Auth
- **Validation**: Zod
- **Security**: Helmet, CORS
- **Logging**: Morgan

## Setup

1.  **Environment Variables**:
    Copy `.env.example` (or create `.env`) and populate:
    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/traders_edge"
    PORT=5000
    FRONTEND_URL="http://localhost:3000"
    BETTER_AUTH_SECRET="your_secret"
    BETTER_AUTH_URL="http://localhost:5000"
    OPENAI_API_KEY="sk-..."
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Database Migration**:
    ```bash
    npx prisma migrate dev
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

## API Endpoints

See `API_DOCUMENTATION.md` in the root directory for detailed endpoint documentation.
