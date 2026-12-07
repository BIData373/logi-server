import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { CategoryWithImageDto } from "../response/category-with-image.dto.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class GetCategoryWithImageDto extends GetContextDto<{
  category: CategoryWithImageDto;
}> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Category", {}, ["image"])
  id: number;
}
