import { Exclude, Expose, Type } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
import { ImageDto } from "../../../images/dto/response/image.dto.js";
import { MetaFieldsDto } from "../../../common/dto/response/meta-fields.dto.js";
import { UserDto } from "../../../user/dto/response/user.dto.js";

@Exclude()
export class SpaceDto extends MetaFieldsDto {
  @ExposeProperty()
  id: number;

  @ExposeProperty()
  name: string;

  @ExposeProperty()
  urlName: string;

  @ExposeProperty({ type: ImageDto })
  @Type(() => ImageDto)
  image: ImageDto;

  @ExposeProperty({ type: UserDto, isArray: true })
  @Type(() => UserDto)
  users: UserDto[];
}
