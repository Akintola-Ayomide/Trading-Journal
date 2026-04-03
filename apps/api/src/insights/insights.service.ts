import {
    Injectable,
    BadRequestException,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { Trade } from '@prisma/client';

@Injectable()
export class InsightsService {
    constructor(private prisma: PrismaService) { }

    async findAll(userId: string) {
        return this.prisma.insight.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async generate(userId: string) {
        const trades = await this.prisma.trade.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 20,
        });

        if (trades.length === 0) {
            throw new BadRequestException('No trades found to analyze');
        }

        const tradesSummary = trades
            .map(
                (t: Trade) =>
                    `${t.asset} ${t.type}: Entry ${t.entry}, Exit ${t.exit}, P/L: ${t.profitLoss}, Emotion: ${t.emotion || 'N/A'}`,
            )
            .join('\n');

        try {
            // Generate pattern analysis
            const patternPrompt = `Analyze these trading records and identify patterns:\n${tradesSummary}\n\nProvide 2-3 specific patterns you notice.`;
            const { text: patterns } = await generateText({
                model: openai('gpt-4o-mini'),
                prompt: patternPrompt,
            });

            // Generate emotion analysis
            const emotionPrompt = `Based on these trades with emotional tags, what emotional patterns are affecting performance?\n${tradesSummary}\n\nAnalyze the correlation between emotions and results.`;
            const { text: emotionAnalysis } = await generateText({
                model: openai('gpt-4o-mini'),
                prompt: emotionPrompt,
            });

            // Generate recommendations
            const recommendationPrompt = `As a trading coach, what are your top 3 recommendations for improvement based on these trades?\n${tradesSummary}\n\nBe specific and actionable.`;
            const { text: recommendations } = await generateText({
                model: openai('gpt-4o-mini'),
                prompt: recommendationPrompt,
            });

            // Save insights to database
            const patternInsight = await this.prisma.insight.create({
                data: {
                    userId,
                    type: 'pattern',
                    content: patterns,
                },
            });

            const emotionInsight = await this.prisma.insight.create({
                data: {
                    userId,
                    type: 'emotion_analysis',
                    content: emotionAnalysis,
                },
            });

            const recommendationInsight = await this.prisma.insight.create({
                data: {
                    userId,
                    type: 'recommendation',
                    content: recommendations,
                },
            });

            return {
                patterns: patternInsight,
                emotionAnalysis: emotionInsight,
                recommendations: recommendationInsight,
            };
        } catch (error: any) {
            // Handle OpenAI specific Quota/Billing errors
            if (
                error.responseBody?.includes('insufficient_quota') ||
                error.message?.includes('quota')
            ) {
                throw new HttpException(
                    'AI service quota exceeded. Please check your OpenAI billing plan.',
                    HttpStatus.PAYMENT_REQUIRED,
                );
            }
            throw error;
        }
    }
}
