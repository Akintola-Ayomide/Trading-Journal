import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    UseGuards,
    Req,
} from '@nestjs/common';
import { Request } from 'express';
import { TradesService } from './trades.service';
import { CreateTradeDto, UpdateTradeDto } from './dto/trade.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('trades')
@UseGuards(JwtAuthGuard)
export class TradesController {
    constructor(private tradesService: TradesService) { }

    findAll(@Req() req: Request) {
        return this.tradesService.findAll((req.user as any).id);
    }

    @Post()
    create(@Req() req: Request, @Body() createTradeDto: CreateTradeDto) {
        return this.tradesService.create((req.user as any).id, createTradeDto);
    }

    @Get('stats/summary')
    getStats(@Req() req: Request) {
        return this.tradesService.getStats((req.user as any).id);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @Req() req: Request) {
        return this.tradesService.findOne(id, (req.user as any).id);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Req() req: Request,
        @Body() updateTradeDto: UpdateTradeDto,
    ) {
        return this.tradesService.update(id, (req.user as any).id, updateTradeDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string, @Req() req: Request) {
        return this.tradesService.remove(id, (req.user as any).id);
    }
}
