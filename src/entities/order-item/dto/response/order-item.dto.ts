import { Exclude, Type } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { VariantDto } from "../../../variant/dto/response/variant.dto.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";

@Exclude()
export class OrderItemDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  orderId: number;

  @ExposeProperty()
  estimatedDate: Date;

  @ExposeProperty()
  status: string;

  @ExposeProperty()
  quantity: number;

  @ExposeProperty({ type: VariantDto })
  @Type(() => VariantDto)
  variant: VariantDto;
}
