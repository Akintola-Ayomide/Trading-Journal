import {
    IsString,
    IsNumber,
    IsEnum,
    IsOptional,
    Min,
} from 'class-validator';

export class CreateTradeDto {
    @IsString()
    asset: string;

    @IsNumber()
    @Min(0)
    entry: number;

    @IsNumber()
    @Min(0)
    exit: number;

    @IsEnum(['long', 'short'])
    type: 'long' | 'short';

    @IsString()
    @IsOptional()
    emotion?: string;

    @IsString()
    @IsOptional()
    notes?: string;

    @IsString()
    @IsOptional()
    status?: string;
}

export class UpdateTradeDto {
    @IsString()
    @IsOptional()
    asset?: string;

    @IsNumber()
    @IsOptional()
    @Min(0)
    entry?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    exit?: number;

    @IsEnum(['long', 'short'])
    @IsOptional()
    type?: 'long' | 'short';

    @IsString()
    @IsOptional()
    emotion?: string;

    @IsString()
    @IsOptional()
    notes?: string;

    @IsString()
    @IsOptional()
    status?: string;
}
