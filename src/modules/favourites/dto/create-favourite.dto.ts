import { IsNumber } from 'class-validator';

export class CreateFavouriteDto {
  @IsNumber()
  userId: number;

  @IsNumber()
  productId: number;
}
