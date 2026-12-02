import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsNumber, IsOptional } from "class-validator";
import { CreateUserDto } from "./create-user.dto";

export class UpsertUserDto extends CreateUserDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  id: number;
}
