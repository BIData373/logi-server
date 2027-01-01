import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { IsUserInSpace } from "../../../common/decorators/is-user-in-space.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ISpaceContext } from "../../interfaces/space-context.interface.js";

export class GetAuthorizedSpaceDto extends GetContextDto<ISpaceContext> {
  @IsUserInSpace(["image", "childSpaces", "parentSpace", "inventory"])
  @Type(() => Number)
  @IsPositive()
  spaceId: number;
}
