import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateCategoryDto {
  @ApiProperty()
  @IsString()
  slug: string;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiPropertyOptional({ type: Number })
  @EntityExists("Image")
  @IsPositive()
  imageId: number;
}
