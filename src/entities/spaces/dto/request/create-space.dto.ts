import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";

export class CreateSpaceDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  urlName: string;

  @ApiProperty()
  @IsPositive()
  @EntityExists("Image")
  image: number;
}
