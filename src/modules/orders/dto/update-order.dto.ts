import { IsNumber, IsOptional, IsEnum, IsArray } from 'class-validator';
import { OrderStatus } from 'src/common/enums/order-status.enum';
import { CreateOrderItemDto } from 'src/modules/order-items/dto';

export class UpdateOrderDto {
  @IsOptional()
  @IsNumber()
  totalAmount?: number;

  @IsOptional()
  @IsEnum(OrderStatus)
  status?: OrderStatus;

  @IsOptional()
  @IsArray()
  orderItems?: CreateOrderItemDto[];
}
