# Migration Quick Start Guide

## Summary of Changes

This server has been refactored from **Express.js with Better Auth** to **NestJS with Passport JWT**.

## What Changed?

### Backend (Server):
1. ✅ Framework: Express.js → NestJS
2. ✅ Auth: Better Auth → Passport JWT (email/password)
3. ✅ Database: Updated Prisma schema (removed Better Auth tables)
4. ✅ Architecture: Modular NestJS structure
5. ✅ Same API endpoints maintained for compatibility

### Frontend (Client):
- ✅ Updated `auth-client.ts` to use custom JWT client
- ✅ Same interface as Better Auth for minimal changes
- ✅ All API endpoints remain the same

## Installation Steps

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Update Database Schema

**IMPORTANT**: This will drop your existing Better Auth tables (user, session, account, verification).
Make sure to backup your data if needed!

```bash
# Drop the old schema (DESTRUCTIVE - will lose data!)
npx prisma migrate reset --force

# OR create a new migration
npx prisma migrate dev --name jwt-auth-migration

# Generate Prisma Client
npx prisma generate
```

### 3. Update Environment Variables

Make sure your `.env` file has:
```env
DATABASE_URL="your-postgresql-connection-string"
PORT=5000
FRONTEND_URL="http://localhost:3000"
JWT_SECRET="your-secret-key-here"
NODE_ENV="development"
OPENAI_API_KEY="your-openai-api-key"
```

### 4. Run the Server

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm run start:prod
```

## Testing the Migration

### 1. Test Authentication

```bash
# Sign Up
curl -X POST http://localhost:5000/api/auth/sign-up/email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}' \
  -c cookies.txt

# Sign In
curl -X POST http://localhost:5000/api/auth/sign-in/email \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  -c cookies.txt

# Get Session (uses cookie from above)
curl -X GET http://localhost:5000/api/auth/get-session \
  -b cookies.txt

# Sign Out
curl -X POST http://localhost:5000/api/auth/sign-out \
  -b cookies.txt
```

### 2. Test Trades API

```bash
# Create a trade (authenticated)
curl -X POST http://localhost:5000/api/trades \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"asset":"BTC","entry":50000,"exit":52000,"type":"long","emotion":"confident"}'

# Get all trades
curl -X GET http://localhost:5000/api/trades \
  -b cookies.txt

# Get stats
curl -X GET http://localhost:5000/api/trades/stats/summary \
  -b cookies.txt
```

## Frontend Updates

### Install Client Dependencies

```bash
cd client
npm install
```

### Update (if needed)

The `auth-client.ts` has been updated to work with JWT. If you're using Better Auth hooks in your components, you may need to update them:

**Before (Better Auth):**
```typescript
import { authClient } from "@/lib/auth-client"

const { data: session } = authClient.useSession()
```

**After (Custom JWT):**
```typescript
import { authClient } from "@/lib/auth-client"
import { useEffect, useState } from "react"

const [session, setSession] = useState(null)

useEffect(() => {
  authClient.getSession().then(setSession)
}, [])
```

OR create a custom hook:
```typescript
// hooks/useSession.ts
import { useState, useEffect } from 'react'
import { authClient } from '@/lib/auth-client'

export function useSession() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authClient.getSession()
      .then(setSession)
      .finally(() => setLoading(false))
  }, [])

  return { session, loading }
}
```

## Troubleshooting

### Database Migration Issues

If you get errors during migration:

```bash
# Reset database (DESTRUCTIVE)
npx prisma migrate reset

# Force push schema
npx prisma db push --force-reset
```

### Cookie Issues

If cookies aren't being set:
1. Check CORS settings in `main.ts`
2. Verify `credentials: 'include'` in frontend fetch calls
3. Check cookie settings (sameSite, secure) match your environment

### Module Not Found Errors

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Regenerate Prisma Client
npx prisma generate
```

## Key Differences

| Feature | Better Auth | Passport JWT |
|---------|-------------|--------------|
| Auth Method | Cookie-based sessions | JWT in HTTP-only cookies |
| Database Tables | 4 (User, Session, Account, Verification) | 1 (User) |
| Password Storage | Built-in | bcrypt (manual) |
| Token Management | Session tokens | JWT tokens |
| Providers | Multiple (email, Google, etc.) | Email only (extensible) |

## Next Steps

1. ✅ Test all endpoints
2. ✅ Update frontend components if using Better Auth hooks
3. ✅ Run client application and verify authentication flow
4. ⚠️ Deploy to production (update environment variables)
5. 📝 Monitor for any issues

## Need Help?

- Check `README.md` for full documentation
- Review the code structure in `src/`
- Check NestJS documentation: https://docs.nestjs.com
- Check Passport JWT docs: http://www.passportjs.org/packages/passport-jwt/
