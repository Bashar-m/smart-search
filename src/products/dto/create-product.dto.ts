import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

 @IsOptional()
  @IsString()
  @MaxLength(100)
  brand?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  category: string;

  @IsInt()
  @Min(0)
  price: number;

  @IsOptional()
  @IsBoolean()
  inStock?: boolean;
}