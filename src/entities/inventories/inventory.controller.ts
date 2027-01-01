import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { UserDto } from "../user/dto/response/user.dto.js";
import { CreateInventoryDto } from "./dto/request/create-inventory.dto.js";
import { GetInventoryWithVariantsDto } from "./dto/request/get-inventory-with-variants.dto.js";
import { GetInventoryDto } from "./dto/request/get-inventory.dto.js";
import { UpdateInventoryDto } from "./dto/request/update-inventory.dto.js";
import { InventoryDto } from "./dto/response/inventory.dto.js";
import { InventoryService } from "./inventory.service.js";
import { PermissionsGuard } from "../permissions/guard/permission.guard.js";
import { IsBiGuard } from "../permissions/guard/is-bi.guard.js";

@Controller("inventories")
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Post()
  @UseGuards(PermissionsGuard)
  @ApiBody({ type: CreateInventoryDto })
  @ApiOperation({ operationId: "createInventory" })
  @ApiResponseDecorator(InventoryDto, HttpStatus.CREATED)
  async createInventory(
    @CurrentUser() user: UserDto,
    @Body() inventory: CreateInventoryDto,
  ) {
    return await this.inventoryService.createInventory(inventory, user.id);
  }

  @Get()
  @UseGuards(IsBiGuard)
  @ApiOperation({ operationId: "listInventories" })
  @ApiResponseDecorator([InventoryDto])
  async getAllInventories() {
    return await this.inventoryService.findAll();
  }

  @Get("/:id/:spaceId")
  @ApiOperation({ operationId: "getInventoryById" })
  @ApiParam({ name: "id", type: Number })
  @ApiParam({ name: "spaceId", type: Number })
  @ApiResponseDecorator(InventoryDto)
  async getInventoryById(@Param() { context }: GetInventoryWithVariantsDto) {
    return context.inventory;
  }

  @Patch("/:id/:spaceId")
  @UseGuards(PermissionsGuard)
  @ApiBody({ type: UpdateInventoryDto })
  @ApiParam({ name: "id", type: Number })
  @ApiParam({ name: "spaceId", type: Number })
  @ApiOperation({ operationId: "updateInventory" })
  @ApiResponseDecorator(InventoryDto)
  async updateInventory(
    @Param() inventory: GetInventoryWithVariantsDto,
    @Body() body: UpdateInventoryDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.inventoryService.updateInventory(
      inventory,
      body,
      user.id,
    );
  }

  @Delete("/:id")
  @UseGuards(IsBiGuard)
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteInventory" })
  @ApiResponseDecorator(InventoryDto)
  async deleteInventory(@Param() inventory: GetInventoryDto) {
    return await this.inventoryService.deleteInventory(inventory.id);
  }
}
