import { ApiProperty } from "@nestjs/swagger";
import { IsArray } from "class-validator";
import type { ICartItemsContext } from "../../../cart-item/interfaces/cart-items-context.interface";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";
import { IsUserInSpace } from "../../../common/decorators/is-user-in-space.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";

export class CreateOrderDto extends GetContextDto<ICartItemsContext> {
  @EntityExists("CartItem")
  @ApiProperty({ type: Number, isArray: true })
  @IsArray()
  @IsId({ each: true })
  cartItems: number[];

  @IsUserInSpace()
  @ApiProperty()
  @IsId()
  spaceId: number;
}
