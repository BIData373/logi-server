import { Exclude, Type } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { OrderItemDto } from "../../../order-item/dto/response/order-item.dto.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";

@Exclude()
export class OrderDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  estimatedDate: Date;

  @ExposeProperty()
  status: string;

  @ExposeProperty()
  deletedAt: Date;

  @ExposeProperty({ type: OrderItemDto, isArray: true })
  @Type(() => OrderItemDto)
  orderItems: OrderItemDto[];
}
