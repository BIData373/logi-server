import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class GetImageDto extends GetContextDto {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Image")
  id: number;
}
