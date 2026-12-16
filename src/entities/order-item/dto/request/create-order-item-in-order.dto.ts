import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class CreateOrderItemInOrderDto {
  @ApiProperty()
  @IsNumber()
  quantity: number;

  @ApiProperty({ type: Number })
  @EntityExists("Variant")
  @IsId()
  variantId: number;

  status: string;

  createdBy: number;
}
