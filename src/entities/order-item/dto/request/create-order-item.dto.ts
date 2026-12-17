import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";
import { CreateOrderItemInOrderDto } from "./create-order-item-in-order.dto.js";

export class CreateOrderItemDto {
  @ApiProperty({ type: Number })
  @EntityExists("Order")
  @IsId()
  orderId: number;

  @ApiProperty()
  @IsNumber()
  quantity: number;

  @ApiProperty({ type: Number })
  @EntityExists("Variant")
  @IsId()
  variantId: number;
}
