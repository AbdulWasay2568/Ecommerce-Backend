import { IsNumber, IsString, IsOptional, IsEnum } from 'class-validator';
import { PaymentStatus } from 'src/common/enums/payment-status.enum';

export class UpdatePaymentDto {
  @IsOptional()
  @IsNumber()
  amount?: number;

  @IsOptional()
  @IsString()
  method?: string;

  @IsOptional()
  @IsEnum(PaymentStatus)
  status?: PaymentStatus;
}
