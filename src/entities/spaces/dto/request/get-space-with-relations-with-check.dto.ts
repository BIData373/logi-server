import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { IsUserInSpace } from "../../../common/decorators/is-in-space.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ISpaceContext } from "../../interfaces/space-context.interface.js";

export class GetSpaceWithRelationsWithCheckDto extends GetContextDto<ISpaceContext> {
  @IsUserInSpace(["image", "childSpaces", "parentSpace"])
  @Type(() => Number)
  @IsPositive()
  id: number;
}
