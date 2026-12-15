import { Type } from "class-transformer";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ICartItemContext } from "../../interfaces/cart-item-context.interface.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class GetCartItemDto extends GetContextDto<ICartItemContext> {
  @Type(() => Number)
  @IsId()
  @EntityExists("CartItem")
  id: number;
}
