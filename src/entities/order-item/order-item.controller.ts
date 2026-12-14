import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import { CreateOrderItemDto } from "./dto/request/create-order-item.dto.js";
import { GetOrderItemDto } from "./dto/request/get-order-item.dto.js";
import { UpdateOrderItemDto } from "./dto/request/update-order-item.dto.js";
import { OrderItemDto } from "./dto/response/order-item.dto.js";
import { OrderItemService } from "./order-item.service.js";
import type { UserDto } from "../user/dto/response/user.dto.js";

@Controller("order-items")
export class OrderItemController {
  constructor(private readonly orderItemService: OrderItemService) {}

  @Post()
  @ApiBody({ type: CreateOrderItemDto })
  @ApiOperation({ operationId: "createOrderItem" })
  @ApiResponseDecorator(OrderItemDto)
  async createOrderItem(
    @Body() orderItem: CreateOrderItemDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.orderItemService.createOrderItem(orderItem, user.id);
  }

  @Get(":id")
  @ApiOperation({ operationId: "getOrderItem" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator(OrderItemDto)
  async getOrderItemById(@Param() { context }: GetOrderItemDto) {
    return context.order;
  }

  @Patch("/:id")
  @ApiBody({ type: UpdateOrderItemDto })
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "updateOrderItem" })
  @ApiResponseDecorator(OrderItemDto)
  async updateOrderItem(
    @Param() orderItem: GetOrderItemDto,
    @Body() updates: UpdateOrderItemDto,
  ) {
    return await this.orderItemService.updateOrderItem(orderItem.id, updates);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteOrderItem" })
  @ApiResponseDecorator(OrderItemDto)
  async deleteOrderItem(@Param() orderItem: GetOrderItemDto) {
    return await this.orderItemService.deleteOrderItem(orderItem.id);
  }
}
