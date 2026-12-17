import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive, IsString } from "class-validator";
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

  @ApiProperty()
  @IsString()
  status: string;

  @ApiProperty({ type: Number })
  @EntityExists("Variant")
  @IsId()
  createdBy: number;
}
