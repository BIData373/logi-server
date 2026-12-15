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
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CreateOrderDto } from "./dto/request/create-order.dto.js";
import { GetOrderDto } from "./dto/request/get-order.dto.js";
import { UpdateOrderDto } from "./dto/request/update-order.dto.js";
import { OrderDto } from "./dto/response/order.dto.js";
import { OrderService } from "./order.service.js";

@Controller("orders")
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get("mine")
  @ApiOperation({ operationId: "getUserOrders" })
  @ApiResponseDecorator([OrderDto])
  async getUserOrders(@CurrentUser() user: UserDto) {
    return await this.orderService.getUserOrdersById(user.id);
  }

  @Post()
  @ApiBody({ type: CreateOrderDto })
  @ApiOperation({ operationId: "createOrder" })
  @ApiResponseDecorator(OrderDto, HttpStatus.CREATED)
  async createOrder(
    @Body() order: CreateOrderDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.orderService.createOrder(user.id);
  }

  @Get(":id")
  @ApiOperation({ operationId: "getOrderById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator(OrderDto)
  async getOrderById(@Param("id") id: number) {
    return await this.orderService.getOrderById(id);
  }

  @Patch("/:id")
  @ApiBody({ type: UpdateOrderDto })
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "updateOrder" })
  @ApiResponseDecorator(OrderDto)
  async updateOrder(
    @Param() order: GetOrderDto,
    @Body() updatedOrder: UpdateOrderDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.orderService.updateOrder(order.id, updatedOrder);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteOrder" })
  @ApiResponseDecorator(OrderDto)
  async deleteOrder(@Param() order: GetOrderDto) {
    return await this.orderService.deleteOrder(order.id);
  }
}
