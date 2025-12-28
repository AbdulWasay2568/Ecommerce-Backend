import { IsString, IsOptional } from 'class-validator';

export class UpdateAddonDto {
  @IsOptional()
  @IsString()
  name?: string;
}
