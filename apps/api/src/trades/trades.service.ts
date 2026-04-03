import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTradeDto, UpdateTradeDto } from './dto/trade.dto';
import { Trade } from '@prisma/client';

@Injectable()
export class TradesService {
    constructor(private prisma: PrismaService) { }

    async findAll(userId: string) {
        return this.prisma.trade.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async create(userId: string, createTradeDto: CreateTradeDto) {
        const profitLoss =
            createTradeDto.type === 'long'
                ? createTradeDto.exit - createTradeDto.entry
                : createTradeDto.entry - createTradeDto.exit;

        return this.prisma.trade.create({
            data: {
                userId,
                ...createTradeDto,
                profitLoss,
            },
        });
    }

    async findOne(id: string, userId: string) {
        const trade = await this.prisma.trade.findUnique({
            where: { id },
        });

        if (!trade || trade.userId !== userId) {
            throw new NotFoundException('Trade not found');
        }

        return trade;
    }

    async update(id: string, userId: string, updateTradeDto: UpdateTradeDto) {
        const existingTrade = await this.findOne(id, userId);

        // Calculate new P/L if prices changed
        let profitLoss = existingTrade.profitLoss;
        if (
            updateTradeDto.entry ||
            updateTradeDto.exit ||
            updateTradeDto.type
        ) {
            const entry = updateTradeDto.entry ?? existingTrade.entry;
            const exit = updateTradeDto.exit ?? existingTrade.exit;
            const type = updateTradeDto.type ?? existingTrade.type;

            profitLoss = type === 'long' ? exit - entry : entry - exit;
        }

        return this.prisma.trade.update({
            where: { id },
            data: {
                ...updateTradeDto,
                profitLoss,
            },
        });
    }

    async remove(id: string, userId: string) {
        await this.findOne(id, userId);

        await this.prisma.trade.delete({
            where: { id },
        });

        return { message: 'Trade deleted' };
    }

    async getStats(userId: string) {
        const trades = await this.prisma.trade.findMany({
            where: { userId },
        });

        const totalTrades = trades.length;
        const winningTrades = trades.filter((t: Trade) => (t.profitLoss ?? 0) > 0).length;
        const losingTrades = trades.filter((t: Trade) => (t.profitLoss ?? 0) < 0).length;
        const totalProfitLoss = trades.reduce(
            (sum: number, t: Trade) => sum + (t.profitLoss || 0),
            0,
        );
        const winRate =
            totalTrades > 0
                ? ((winningTrades / totalTrades) * 100).toFixed(2)
                : '0.00';
        const avgWin =
            winningTrades > 0
                ? (
                    trades
                        .filter((t: Trade) => (t.profitLoss ?? 0) > 0)
                        .reduce((sum: number, t: Trade) => sum + (t.profitLoss || 0), 0) / winningTrades
                ).toFixed(2)
                : '0.00';
        const avgLoss =
            losingTrades > 0
                ? (
                    trades
                        .filter((t: Trade) => (t.profitLoss ?? 0) < 0)
                        .reduce((sum: number, t: Trade) => sum + (t.profitLoss || 0), 0) / losingTrades
                ).toFixed(2)
                : '0.00';

        // Charts Data
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const winLossByDay = days.map((day) => ({ day, wins: 0, losses: 0 }));

        trades.forEach((trade: Trade) => {
            const dayIndex = new Date(trade.createdAt).getDay();
            const dayName = days[dayIndex];
            const dayData = winLossByDay.find((d) => d.day === dayName);
            if (dayData) {
                if ((trade.profitLoss ?? 0) > 0) dayData.wins++;
                else if ((trade.profitLoss ?? 0) < 0) dayData.losses++;
            }
        });

        const assetMap: Record<string, number> = {};
        trades.forEach((trade: Trade) => {
            const asset = (trade.asset || 'UNKNOWN').toUpperCase();
            assetMap[asset] = (assetMap[asset] || 0) + 1;
        });

        const COLORS = [
            '#00FF94',
            '#6B5BFF',
            '#FF4C4C',
            '#00D9FF',
            '#FFA500',
            '#FF00FF',
        ];

        const assetDistribution = Object.keys(assetMap).map((name, index) => ({
            name,
            value: Number(((assetMap[name] / (totalTrades || 1)) * 100).toFixed(0)),
            fill: COLORS[index % COLORS.length],
        }));

        return {
            totalTrades,
            winningTrades,
            losingTrades,
            winRate,
            totalProfitLoss: totalProfitLoss.toFixed(2),
            avgWin,
            avgLoss,
            winLossByDay: winLossByDay.filter((d) =>
                ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(d.day),
            ),
            assetDistribution,
        };
    }
}
