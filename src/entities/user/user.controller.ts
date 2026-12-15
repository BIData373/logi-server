import { Body, Controller, Get, HttpStatus, Param, Post } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { CartItemDto } from "../cart-item/dto/response/cart-item.dto.js";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { OrderDto } from "../order/dto/response/order.dto.js";
import { CreateUserDto } from "./dto/request/create-user.dto.js";
import type { UserWithOrdersDto } from "./dto/response/user-with-orders.dto.js";
import { UserDto } from "./dto/response/user.dto.js";
import { UserService } from "./user.service.js";
import type { UserWithCartDto } from "./dto/response/user-with-cart.dto.js";

@Controller("users")
export class UserController {
  constructor(private readonly service: UserService) {}
  @Post()
  @ApiOperation({ operationId: "createUser" })
  @ApiBody({ type: CreateUserDto })
  @ApiResponseDecorator(UserDto, HttpStatus.CREATED)
  async createUser(@Body() user: CreateUserDto) {
    return await this.service.createUser(user);
  }

  @Get(":id/orders")
  @ApiOperation({ operationId: "getUserOrders" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator([OrderDto])
  async getUserOrders(@Param("id") id: number) {
    return await this.service.getUserOrdersById(id);
  }

  @Get(":id/cart")
  @ApiOperation({ operationId: "getUserCart" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator([CartItemDto])
  async getUserCart(@Param("id") id: number) {
    return await this.service.getUserCart(id);
  }
}
