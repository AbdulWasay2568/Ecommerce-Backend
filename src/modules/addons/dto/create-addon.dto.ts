import { IsString, IsNumber } from 'class-validator';

export class CreateAddonDto {
  @IsNumber()
  productId: number;

  @IsString()
  name: string;
}
