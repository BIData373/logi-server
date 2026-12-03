import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateOrderItemDto {
  @ApiProperty()
  @IsNumber()
  quantity: number;

  @ApiProperty({ type: Number })
  @EntityExists("Variant")
  @IsPositive()
  variantId: number;

  @ApiProperty({ type: Number })
  @EntityExists("Order")
  @IsPositive()
  orderId: number;
}
