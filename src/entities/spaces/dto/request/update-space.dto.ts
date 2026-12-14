import { ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsArray, IsOptional, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { CreateSpaceDto } from "./create-space.dto.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class UpdateSpaceDto extends PartialType(CreateSpaceDto) {
  @ApiPropertyOptional({ type: Number, isArray: true })
  @IsOptional()
  @IsArray()
  @IsId({ each: true })
  @EntityExists("User", { each: true })
  users: number[];
}
