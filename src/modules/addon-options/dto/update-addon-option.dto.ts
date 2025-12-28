import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UpdateAddonOptionDto {
  @IsOptional()
  @IsString()
  optionName?: string;

  @IsOptional()
  @IsNumber()
  additionalPrice?: number;
}
