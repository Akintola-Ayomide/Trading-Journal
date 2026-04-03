import {
    Controller,
    Post,
    Get,
    Body,
    Res,
    Req,
    UseGuards,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { Response, Request } from 'express';
import { AuthService } from './auth.service';
import { SignUpDto, SignInDto } from './dto/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('sign-up/email')
    async signUp(@Body() signUpDto: SignUpDto, @Res() res: Response) {
        const result = await this.authService.signUp(signUpDto);

        const isProd = process.env.NODE_ENV === 'production' || !!process.env.RAILWAY_ENVIRONMENT;

        // Set JWT token in HTTP-only cookie
        res.cookie('access_token', result.token, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return res.json({
            user: result.user,
            token: result.token,
        });
    }

    @Post('sign-in/email')
    @HttpCode(HttpStatus.OK)
    async signIn(@Body() signInDto: SignInDto, @Res() res: Response) {
        const result = await this.authService.signIn(signInDto);

        const isProd = process.env.NODE_ENV === 'production' || !!process.env.RAILWAY_ENVIRONMENT;

        // Set JWT token in HTTP-only cookie
        res.cookie('access_token', result.token, {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? 'none' : 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return res.json({
            user: result.user,
            token: result.token,
        });
    }

    @Get('get-session')
    @UseGuards(JwtAuthGuard)
    async getSession(@Req() req: Request) {
        return this.authService.getSession((req.user as any).id);
    }

    @Post('sign-out')
    @HttpCode(HttpStatus.OK)
    async signOut(@Res() res: Response) {
        const isProd = process.env.NODE_ENV === 'production' || !!process.env.RAILWAY_ENVIRONMENT;
        
        // Clear the access token cookie
        res.clearCookie('access_token', {
            httpOnly: true,
            secure: isProd,
            sameSite: isProd ? 'none' : 'lax',
        });
        return res.json({ message: 'Signed out successfully' });
    }
}
