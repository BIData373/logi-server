import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsPositive, IsString } from "class-validator";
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
}
