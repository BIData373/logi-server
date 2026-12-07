import { Type } from "class-transformer";
import { IsPositive as IsId } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ICartItemContext } from "../../interfaces/cart-item-context.interface.js";

export class GetCartItemDto extends GetContextDto<ICartItemContext> {
  @Type(() => Number)
  @IsId()
  @EntityExists("CartItem")
  id: number;
}
