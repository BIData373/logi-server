import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsOptional, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateSpaceDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  urlName: string;

  @ApiProperty()
  @IsInt()
  @EntityExists("Image")
  image: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @EntityExists("Space")
  parentSpaceId: number;
}
