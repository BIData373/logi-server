import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { OrderDto } from "../response/order.dto.js";

export class GetOrderDto extends GetContextDto<{ order: OrderDto }> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Order", {}, ["orderItems"])
  id: number;
}
