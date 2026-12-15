import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { CreateCategoryDto } from "./create-category.dto.js";

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}
