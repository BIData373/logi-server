import { Type } from "class-transformer";
import { IsPositive } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { IPermissionContext } from "../../interfaces/permission-context.interface.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class GetPermissionDto extends GetContextDto<IPermissionContext> {
  @Type(() => Number)
  @IsPositive()
  @EntityExists("Permission")
  id: number;

  @IsId()
  spaceId: number;
}
