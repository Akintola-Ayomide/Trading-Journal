import { Controller, Get, Post, UseGuards, Req } from '@nestjs/common';
import { Request } from 'express';
import { InsightsService } from './insights.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('insights')
@UseGuards(JwtAuthGuard)
export class InsightsController {
    constructor(private insightsService: InsightsService) { }

    @Get()
    findAll(@Req() req: Request) {
        return this.insightsService.findAll((req.user as any).id);
    }

    @Post('generate')
    generate(@Req() req: Request) {
        return this.insightsService.generate((req.user as any).id);
    }
}
