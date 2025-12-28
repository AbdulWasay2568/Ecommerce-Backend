import { IsString, IsNumber } from 'class-validator';

export class CreateShippingInfoDto {
  @IsNumber()
  orderId: number;

  @IsString()
  houseNo: string;

  @IsString()
  street: string;

  @IsString()
  society: string;

  @IsString()
  city: string;

  @IsString()
  zipCode: string;
}
