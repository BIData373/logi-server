import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsArray, IsBoolean, IsPositive, IsString } from "class-validator";
import { TransformToBoolean } from "../../../common/decorators/transform-to-boolean.decorator.js";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateVariantDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsString()
  sku: string;

  @ApiProperty()
  @TransformToBoolean()
  @IsBoolean()
  isPrivate: boolean;

  @ApiProperty({ type: Number })
  @EntityExists("Product")
  @IsPositive()
  productId: number;
}
