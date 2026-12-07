import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsOptional, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";

export class CreateProductDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiPropertyOptional({ type: Number, isArray: true })
  @IsArray()
  @IsPositive({ each: true })
  @EntityExists("Image", { each: true })
  imagesToAdd: number[];

  @ApiProperty({ type: Number })
  @EntityExists("Category")
  @IsId()
  categoryId: number;
}
