import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { IInventoryContext } from "../../interfaces/inventory-context.interface.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class GetInventoryWithVariantsDto extends GetContextDto<IInventoryContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Inventory", ["variants"])
  id: number;

  @IsId()
  spaceId: number;
}
