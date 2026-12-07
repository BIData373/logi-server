import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import type { UserDto } from "../response/user.dto.js";

export class GetUserDto extends GetContextDto<{ user: UserDto }> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("User")
  id: number;
}
