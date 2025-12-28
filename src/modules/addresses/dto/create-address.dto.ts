import { IsString, IsNumber } from 'class-validator';

export class CreateAddressDto {
  @IsNumber()
  userId: number;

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
