import { Exclude, Expose } from "class-transformer";
import { ExposeProperty } from "../../../common/decorators/expose-property.decorator.js";
@Exclude()
export class UserDto {
  @ExposeProperty()
  username: string;

  @ExposeProperty()
  id: number;

  @ExposeProperty()
  name: string;

  @ExposeProperty()
  email: string;
}
