import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { ISpaceContext } from "../../interfaces/space-context.interface.js";

export class GetSpaceDto extends GetContextDto<ISpaceContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Space")
  spaceId: number;
}
