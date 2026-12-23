import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import { CreateCartItemDto } from "./dto/request/create-cart-item.dto.js";
import { UpdateCartItemDto } from "./dto/request/update-cart-item.dto.js";

@Injectable()
export class CartItemService {
  constructor(private readonly prisma: PrismaService) {}

  async createCartItem(
    { variantId, ...cartItem }: CreateCartItemDto,
    createdById: number,
  ) {
    return await this.prisma.orm.CartItem.create({
      ...cartItem,
      createdById,
      variantId,
      status: "created",
    });
  }

  async updateCartItem(id: number, updates: UpdateCartItemDto) {
    return await this.prisma.orm.CartItem.where({ id }).update({
      ...updates,
    });
  }

  async getCartItemById(id: number) {
    return await this.prisma.orm.CartItem.include("variant", (variant) =>
      variant.include("product"),
    ).first({ id });
  }

  async deleteCartItem(id: number) {
    return await this.prisma.orm.CartItem.where({ id }).update({
      deletedAt: new Date(),
    });
  }

  async getUserCart(userId: number) {
    return await this.prisma.orm.CartItem.include("variant", (variant) =>
      variant.include("product", (product) => product.include("images")),
    )
      .where((item) => item.createdById.eq(userId))
      .all();
  }
}
