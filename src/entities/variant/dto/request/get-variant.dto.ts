import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { VariantDto } from "../response/variant.dto.js";

export class GetVariantDto extends GetContextDto<{ variant: VariantDto }> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Variant")
  id: number;
}
