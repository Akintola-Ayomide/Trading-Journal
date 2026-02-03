import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Global prefix
    app.setGlobalPrefix('api');

    // Enable CORS
    const allowedOrigins = [
        process.env.FRONTEND_URL,
        'http://localhost:3000',
        'https://trader-edge-gray.vercel.app',
    ].filter(Boolean);

    app.enableCors({
        origin: (origin, callback) => {
            console.log('Incoming Request Origin:', origin);
            // Allow requests with no origin (like mobile apps or curl)
            if (!origin) return callback(null, true);

            const isAllowed = allowedOrigins.some(
                (allowed) => origin.includes(allowed) || allowed.includes(origin),
            );

            if (
                isAllowed ||
                origin.includes('vercel.app') ||
                origin.includes('railway.app')
            ) {
                callback(null, true);
            } else {
                callback(null, true); // Temporarily allow all during debugging if needed
            }
        },
        credentials: true,
    });

    // Global validation pipe
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
        }),
    );

    // Cookie parser
    app.use(cookieParser());

    const port = process.env.PORT || 5000;
    await app.listen(port);
    console.log(`Server running on port ${port}`);
}

bootstrap();
