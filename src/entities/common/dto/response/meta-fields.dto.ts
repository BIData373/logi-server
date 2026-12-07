import { Type } from "class-transformer";
import { ExposeProperty } from "../../decorators/expose-property.decorator.js";
import { UserDto } from "../../../user/dto/response/user.dto.js";

export class MetaFieldsDto {
  @ExposeProperty()
  createdAt: Date;

  @ExposeProperty({ type: UserDto })
  @Type(() => UserDto)
  createdBy: UserDto;

  @ExposeProperty()
  updatedAt: Date;

  @ExposeProperty({ type: UserDto })
  @Type(() => UserDto)
  updatedBy: UserDto;
}
