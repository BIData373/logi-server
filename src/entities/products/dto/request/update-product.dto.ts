import { ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsArray, IsOptional, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { CreateProductDto } from "./create-product.dto.js";

export class UpdateProductDto extends PartialType(CreateProductDto) {}
