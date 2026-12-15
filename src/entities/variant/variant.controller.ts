import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CreateVariantDto } from "./dto/request/create-variant.dto.js";
import { GetVariantDto } from "./dto/request/get-variant.dto.js";
import { UpdateVariantDto } from "./dto/request/update-variant.dto.js";
import { VariantDto } from "./dto/response/variant.dto.js";
import { VariantService } from "./variant.service.js";

@Controller("variants")
export class VariantController {
  constructor(private readonly variantService: VariantService) {}
  @Post()
  @ApiBody({ type: CreateVariantDto })
  @ApiOperation({ operationId: "createVariant" })
  @ApiParam({ name: "productId", type: Number })
  @ApiResponseDecorator(VariantDto, HttpStatus.CREATED)
  async createVariant(
    @Body() variant: CreateVariantDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.variantService.createVariant(variant, user.id);
  }

  @Get("/:id")
  @ApiOperation({ operationId: "getVariantById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator(VariantDto)
  async getVariantById(@Param() { context }: GetVariantDto) {
    return context.variant;
  }

  @Patch("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "updateVariant" })
  @ApiBody({ type: UpdateVariantDto })
  @ApiResponseDecorator(VariantDto)
  async updateVariant(
    @Param() variant: GetVariantDto,
    @Body() newVariant: UpdateVariantDto,
    @CurrentUser() user: GetUserDto,
  ) {
    return await this.variantService.updateVariant(
      variant.id,
      newVariant,
      user.id,
    );
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteVariant" })
  @ApiResponseDecorator(VariantDto)
  async deleteVariant(@Param() variant: GetVariantDto) {
    return await this.variantService.deleteVariant(variant.id);
  }
}
