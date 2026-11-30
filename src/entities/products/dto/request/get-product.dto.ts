import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ProductDto } from "../response/product.dto.js";

export class GetProductDto extends GetContextDto<{ product: ProductDto }> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Product", {}, ["variants"])
  id: number;
}
