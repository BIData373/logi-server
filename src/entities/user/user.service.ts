import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { CreateUserDto } from "./dto/request/create-user.dto.js";
import type { UserWithOrdersDto } from "./dto/response/user-with-orders.dto.js";
import type { OrderDto } from "../order/dto/response/order.dto.js";
import type { UserWithCartDto } from "./dto/response/user-with-cart.dto.js";
import type { CartItemDto } from "../cart-item/dto/response/cart-item.dto.js";
import type { UserDto } from "./dto/response/user.dto.js";
import type { UpdateUserDto } from "./dto/request/update-user.dto.js";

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

  async upsertUser(user: CreateUserDto) {
    return await this.prisma.orm.User.upsert({
      create: user,
      update: user,
      conflictOn: { email: user.email },
    });
  }
}
