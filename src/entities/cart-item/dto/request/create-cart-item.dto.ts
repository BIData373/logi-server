import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class CreateCartItemDto {
  @ApiProperty()
  @IsPositive()
  quantity: number;

  @EntityExists("Variant")
  @IsId()
  variantId: number;
}
