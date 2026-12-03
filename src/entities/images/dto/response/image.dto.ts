import { Exclude } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";

@Exclude()
export class ImageDto extends MetaFieldsDto {
  @ExposeProperty()
  name: string;

  @ExposeProperty()
  url: string;

  @ExposeProperty()
  id: number;
}
