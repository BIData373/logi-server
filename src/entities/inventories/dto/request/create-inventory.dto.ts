import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsOptional, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class CreateInventoryDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiPropertyOptional({ type: Number, isArray: true })
  @IsOptional()
  @IsArray()
  @IsId({ each: true })
  @EntityExists("Variant")
  variantsToAdd: number[];

  @ApiProperty()
  @IsId()
  @EntityExists("Space")
  spaceId: number;
}
