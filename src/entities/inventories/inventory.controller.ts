import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CreateInventoryDto } from "./dto/request/create-inventory.dto.js";
import { GetInventoryDto } from "./dto/request/get-inventory.dto.js";
import { UpdateInventoryDto } from "./dto/request/update-inventory.dto.js";
import { InventoryDto } from "./dto/response/inventory.dto.js";
import { InventoryService } from "./inventory.service.js";
import { GetInventoryWithVariantsDto } from "./dto/request/get-inventory-with-variants.dto.js";
import { addUserToContext } from "../common/interceptors/add-user-to-context.interceptor.js";

@Controller("inventories")
export class InventoryController {
  constructor(private readonly service: InventoryService) {}

  @Post()
  @ApiBody({ type: CreateInventoryDto })
  @ApiOperation({ operationId: "createInventory" })
  @ApiResponseDecorator(InventoryDto, HttpStatus.CREATED)
  async createInventory(
    @CurrentUser() user: UserDto,
    @Body() inventory: CreateInventoryDto,
  ) {
    return await this.service.createInventory(inventory, user.id);
  }

  @Get()
  @ApiOperation({ operationId: "getAllInventories" })
  @ApiResponseDecorator([InventoryDto])
  async getAllInventories() {
    return await this.service.findAll();
  }

  @Get("/:id")
  @ApiOperation({ operationId: "getInventoryById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator(GetInventoryWithVariantsDto)
  async getInventoryById(@Param() { context }: GetInventoryWithVariantsDto) {
    return context.inventory;
  }

  @ApiBody({ type: UpdateInventoryDto })
  @ApiParam({ name: "id", type: Number })
  @Patch("/:id")
  @ApiOperation({ operationId: "updateInventory" })
  @ApiResponseDecorator(InventoryDto)
  async updateInventory(
    @Param() inventory: GetInventoryWithVariantsDto,
    @Body() body: UpdateInventoryDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.service.updateInventory(inventory, body, user.id);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteInventory" })
  @ApiResponseDecorator(InventoryDto)
  async deleteInventory(@Param() inventory: GetInventoryDto) {
    return await this.service.deleteInventory(inventory.id);
  }
}
