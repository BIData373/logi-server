import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { CategoryDto } from "../response/category.dto.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import type { ICategoryContext } from "../../interfaces/categories-context.interface.js";

export class GetCategoryDto extends GetContextDto<ICategoryContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Category")
  id: number;
}
