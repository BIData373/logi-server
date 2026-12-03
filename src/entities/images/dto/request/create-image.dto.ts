import { Transform, Type } from "class-transformer";
import {
  IsBoolean,
  IsEmail,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
} from "class-validator";
import { TransformToBoolean } from "../../../common/decorators/transform-to-boolean.decorator.js";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateImageDto {
  @ApiProperty()
  @IsUrl()
  url: string;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @TransformToBoolean()
  @IsBoolean()
  isPrimary: boolean;

  @ApiPropertyOptional({ type: Number })
  @EntityExists("Product")
  @IsOptional()
  @IsPositive()
  productId: number;
}
