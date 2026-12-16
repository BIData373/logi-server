import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsArray, IsOptional, IsPositive, IsString } from "class-validator";
import { EntityExists } from "../../../common/decorators/entity-exists.decorator.js";
import { IsId } from "../../../common/decorators/is-id.decorator.js";
import { CreateInventoryDto } from "./create-inventory.dto.js";

export class UpdateInventoryDto extends PartialType(CreateInventoryDto) {}
