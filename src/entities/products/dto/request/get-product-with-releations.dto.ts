import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import type { ProductWithVariantsDto } from "../response/product-with-variant.dto.js";

export class GetProductWithRelationsDto extends GetContextDto<{
  product: ProductWithVariantsDto;
}> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Product", {}, ["variants", "images"])
  id: number;
}
