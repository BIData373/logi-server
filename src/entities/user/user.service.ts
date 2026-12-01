import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { CreateUserDto } from "./dto/request/create-user.dto.js";
import type { UserWithOrdersDto } from "./dto/response/user-with-orders.dto.js";
import type { OrderDto } from "../order/dto/response/order.dto.js";
import type { UserWithCartDto } from "./dto/response/user-with-cart.dto.js";
import type { CartItemDto } from "../cart-item/dto/response/cart-item.dto.js";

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
  async getUserOrdersById(id: number): Promise<OrderDto[]> {
    const user = (await this.prisma.orm.User.include("orders", (orders) =>
      orders.include("orderItems", (orderItems) =>
        orderItems.include("variant", (variant) => variant.include("product")),
      ),
    ).first({ id })) as unknown as UserWithOrdersDto;
    return user.orders;
  }

  async getUserCart(id: number): Promise<CartItemDto[]> {
    const user = (await this.prisma.orm.User.include("cart", (cart) =>
      cart.include("variant", (variant) => variant.include("product")),
    ).first({ id })) as unknown as UserWithCartDto;
    return user.cart;
  }
}
