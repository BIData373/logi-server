import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";

export class GetVariantDto extends GetContextDto {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Variant")
  id: number;
}
