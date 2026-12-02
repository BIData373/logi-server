import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { CreateUserDto } from "./dto/request/create-user.dto.js";
import type { UserWithOrdersDto } from "./dto/response/user-with-orders.dto.js";
import type { OrderDto } from "../order/dto/response/order.dto.js";
import type { UserWithCartDto } from "./dto/response/user-with-cart.dto.js";
import type { CartItemDto } from "../cart-item/dto/response/cart-item.dto.js";
import type { UserDto } from "./dto/response/user.dto.js";
import type { UpsertUserDto } from "./dto/request/upsert-user.dto.js";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}
  async createUser(user: CreateUserDto) {
    return await this.prisma.orm.User.create({
      email: user.email,
      username: user.username,
      name: user.name,
    });
  }
  async getUserOrdersById(userId: number) {
    const order = await this.prisma.orm.Order.include(
      "orderItems",
      (orderItems) =>
        orderItems.include("variant", (variant) =>
          variant
            .include("product", (product) => product.include("images"))
            .where((order) => order.createdById.eq(userId)),
        ),
    ).all();
    return order;
  }

  async getUserCart(userId: number) {
    const cart = await this.prisma.orm.CartItem.include("variant", (variant) =>
      variant.include("product", (product) => product.include("images")),
    )
      .where((item) => item.createdById.eq(userId))
      .all();
    return cart;
  }
  async upsertUser(user: CreateUserDto) {
    return await this.prisma.orm.User.upsert({
      create: user,
      update: user,
      conflictOn: { email: user.email },
    });
  }
}
