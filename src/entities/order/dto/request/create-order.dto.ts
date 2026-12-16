import { IsArray, IsOptional, IsPositive } from "class-validator";
import type { CartItemDto } from "../../../cart-item/dto/response/cart-item.dto";
import type { ICartItemsContext } from "../../../cart-item/interfaces/cart-items-context.interface";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";
import { ApiProperty } from "@nestjs/swagger";
import { IsUserInSpace } from "../../../common/decorators/is-in-space.js";

export class CreateOrderDto extends GetContextDto<ICartItemsContext> {
  @EntityExists("CartItem")
  @ApiProperty({ type: Number, isArray: true })
  @IsArray()
  @IsId({ each: true })
  cartItems: number[];

  @IsUserInSpace()
  @ApiProperty()
  @IsArray()
  @IsId()
  spaceId: number;
}
