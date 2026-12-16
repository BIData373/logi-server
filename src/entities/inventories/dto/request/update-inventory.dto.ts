import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsOptional, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class UpdateInventoryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name: string;

  @ApiPropertyOptional({ type: Number, isArray: true })
  @IsOptional()
  @IsArray()
  @IsPositive({ each: true })
  @EntityExists("Image")
  variants: number[];
}
