import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ProductDto } from "../response/product.dto.js";
import type { IProductContext } from "../../interfaces/product-context.interface.js";

export class GetProductWithImagesAndVariantsDto extends GetContextDto<IProductContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Product", {}, ["images", "variants"])
  id: number;
}
