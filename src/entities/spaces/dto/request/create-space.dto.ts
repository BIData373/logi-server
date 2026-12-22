import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
} from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { GetContextDto } from "../../../common/dto/request/get-context.dto.js";
import type { IParentSpaceContext } from "../../interfaces/parent-space-context.interface.js";

export class CreateSpaceDto extends GetContextDto<IParentSpaceContext> {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  urlName: string;

  @ApiProperty()
  @IsInt()
  @EntityExists("Image")
  imageId: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @EntityExists("Space", [], "parentSpace")
  parentSpaceId?: number;
}
