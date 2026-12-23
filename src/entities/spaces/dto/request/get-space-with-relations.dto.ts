import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsUserInSpace } from "../../../common/decorators/is-user-in-space.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ISpaceContext } from "../../interfaces/space-context.interface.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class GetSpaceWithRelationsDto extends GetContextDto<ISpaceContext> {
  @EntityExists("Space", [
    "image",
    "childSpaces",
    "parentSpace",
    "users",
    "inventory",
  ])
  @Type(() => Number)
  @IsId()
  spaceId: number;
}
