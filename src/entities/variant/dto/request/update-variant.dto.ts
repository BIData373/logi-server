import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsArray,
  IsBoolean,
  IsOptional,
  IsPositive,
  IsString,
} from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { TransformToBoolean } from "../../../common/decorators/transform-to-boolean.decorator.js";

export class UpdateVariantDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  name: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  sku: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsPositive()
  @EntityExists("Product")
  productId: number;

  @ApiPropertyOptional()
  @IsOptional()
  @TransformToBoolean()
  @IsBoolean()
  isPrivate: boolean;
}
