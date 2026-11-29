import { Type } from "class-transformer";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class GetUserOrdersDto extends GetContextDto {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("User", {}, ["orders"])
  id: number;
}
