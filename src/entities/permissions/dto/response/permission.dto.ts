import { Exclude } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";

@Exclude()
export class PermissionDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  userId: number;

  @ExposeProperty({ nullable: true })
  spaceId: number | null;

  @ExposeProperty()
  isBi: boolean;
}
