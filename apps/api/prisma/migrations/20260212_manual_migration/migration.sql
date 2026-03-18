-- First, check and drop old better-auth tables
DROP TABLE IF EXISTS "Account" CASCADE;
DROP TABLE IF EXISTS "Session" CASCADE;

-- Handle User table (might be "User" or "user")
DO $$
BEGIN
    -- If "User" exists, modify it
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'User') THEN
        ALTER TABLE "User" DROP COLUMN IF EXISTS "emailVerified";
        ALTER TABLE "User" DROP COLUMN IF EXISTS "image";
        ALTER TABLE "User" ALTER COLUMN "name" SET NOT NULL;
        ALTER TABLE "User" ALTER COLUMN "email" SET NOT NULL;
        ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "password" TEXT NOT NULL DEFAULT '';
        ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
        ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
        
        -- Rename to lowercase
        ALTER TABLE "User" RENAME TO "user";
    -- If "user" already exists, just modify it
    ELSIF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'user') THEN
        ALTER TABLE "user" DROP COLUMN IF EXISTS "emailVerified";
        ALTER TABLE "user" DROP COLUMN IF EXISTS "image";
        ALTER TABLE "user" ALTER COLUMN "name" SET NOT NULL;
        ALTER TABLE "user" ALTER COLUMN "email" SET NOT NULL;
        ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "password" TEXT NOT NULL DEFAULT '';
        ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
        ALTER TABLE "user" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
    -- If neither exists, create the table
    ELSE
        CREATE TABLE "user" (
            "id" TEXT NOT NULL,
            "name" TEXT NOT NULL,
            "email" TEXT NOT NULL,
            "password" TEXT NOT NULL,
            "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
            "updatedAt" TIMESTAMP(3) NOT NULL,
            CONSTRAINT "user_pkey" PRIMARY KEY ("id")
        );
        CREATE UNIQUE INDEX "user_email_key" ON "user"("email");
    END IF;
END $$;
