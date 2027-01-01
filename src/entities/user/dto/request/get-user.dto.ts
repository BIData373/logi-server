import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import type { UserDto } from "../response/user.dto.js";
import { ApiProperty } from "@nestjs/swagger";

export class GetUserDto extends GetContextDto<{ user: UserDto }> {
  @ApiProperty()
  @Type(() => Number)
  @IsPositive()
  @EntityExists("User")
  id: number;
}
