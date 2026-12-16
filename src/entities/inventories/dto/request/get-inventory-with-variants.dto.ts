import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { InventoryDto } from "../response/inventory.dto.js";
import type { IInventoryContext } from "../../interfaces/inventory-context.interface.js";

export class GetInventoryWithVariantsDto extends GetContextDto<IInventoryContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Inventory", {}, ["variants"])
  id: number;
}
