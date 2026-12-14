import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ICategoryWithImageContext } from "../../interfaces/categories-with-image-context.interface.js";

export class GetCategoryWithImageDto extends GetContextDto<ICategoryWithImageContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Category", {}, ["image"])
  id: number;
}
