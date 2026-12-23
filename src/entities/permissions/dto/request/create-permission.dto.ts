import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class CreatePermissionDto {
  @ApiProperty()
  @IsId()
  @EntityExists("User")
  userId: number;

  @EntityExists("Space")
  @ApiProperty()
  @IsId()
  @IsNotEmpty()
  spaceId: number;
}
