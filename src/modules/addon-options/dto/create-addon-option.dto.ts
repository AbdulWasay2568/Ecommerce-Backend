import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateAddonOptionDto {
  @IsNumber()
  addonId: number;

  @IsString()
  optionName: string;

  @IsOptional()
  @IsNumber()
  additionalPrice?: number;
}
