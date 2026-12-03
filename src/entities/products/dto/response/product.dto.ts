import { Exclude, Expose, Type } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { ImageDto } from "../../../images/dto/response/image.dto.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";

@Exclude()
export class ProductDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  name: string;

  @ExposeProperty()
  description: string;

  @ExposeProperty({ type: ImageDto, isArray: true })
  @Type(() => ImageDto)
  images: ImageDto[];
}
