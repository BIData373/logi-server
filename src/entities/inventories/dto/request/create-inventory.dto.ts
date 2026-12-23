import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";
import type { ISpaceContext } from "../../../spaces/interfaces/space-context.interface.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";

export class CreateInventoryDto extends GetContextDto<ISpaceContext> {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ type: Number, isArray: true })
  @IsOptional()
  @IsArray()
  @IsId({ each: true })
  @EntityExists("Variant")
  variants: number[];

  @ApiProperty()
  @IsId()
  @EntityExists("Space", ["inventory"])
  spaceId: number;
}
