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
import { ApiResponse } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CartItemService } from "./cart-item.service.js";
import { CreateCartItemDto } from "./dto/request/create-cart-item.dto.js";
import { GetCartItemDto } from "./dto/request/get-cart-item.dto.js";
import { UpdateCartItemDto } from "./dto/request/update-cart-item.dto.js";
import { CartItemDto } from "./dto/response/cart-item.dto.js";

@Controller("cart-items")
export class CartItemController {
  constructor(private readonly cartItemService: CartItemService) {}

  @Post()
  @ApiBody({ type: CreateCartItemDto })
  @ApiOperation({ operationId: "createCartItem" })
  @ApiResponse(CartItemDto, false, 201)
  async createCartItem(
    @Body() cartItem: CreateCartItemDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.cartItemService.createCartItem(cartItem, user.id);
  }

  @Get(":id")
  @ApiOperation({ operationId: "getCartItemById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse(CartItemDto)
  async getCartItemById(@Param("id") id: number) {
    return await this.cartItemService.getCartItemById(id);
  }

  @Patch("/:id")
  @ApiBody({ type: UpdateCartItemDto })
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "updateCartItem" })
  @ApiResponse(CartItemDto)
  async updateCartItem(
    @Param() cartItem: GetCartItemDto,
    @Body() newCartItem: UpdateCartItemDto,
  ) {
    return await this.cartItemService.updateCartItem(cartItem.id, newCartItem);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteCartItem" })
  @ApiResponse(CartItemDto)
  async deleteCartItem(@Param() cartItem: GetCartItemDto) {
    return await this.cartItemService.deleteCartItem(cartItem.id);
  }
}
