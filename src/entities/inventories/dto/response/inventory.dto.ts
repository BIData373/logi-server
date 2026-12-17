import { Exclude, Type } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";
import { VariantDto } from "../../../variant/dto/response/variant.dto.js";

@Exclude()
export class InventoryDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  name: string;

  @ExposeProperty({ type: VariantDto, isArray: true })
  @Type(() => VariantDto)
  variants: VariantDto[];
}
