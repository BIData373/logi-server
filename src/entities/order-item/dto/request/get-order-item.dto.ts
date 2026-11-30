import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { OrderItemDto } from "../response/order-item.dto.js";

export class GetOrderItemDto extends GetContextDto<{ order: OrderItemDto }> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("OrderItem", {}, ["variant"])
  id: number;
}
