import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateCartItemDto {
  @ApiProperty()
  @IsNumber()
  quantity: number;

  @ApiProperty({ type: Number })
  @EntityExists("Variant")
  @IsPositive()
  variantId: number;
}
