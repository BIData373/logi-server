import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { UpdateOrderDto } from "./dto/request/update-order.dto.js";
import type { CreateOrderDto } from "./dto/request/create-order.dto.js";
import { CreateOrderItemDto } from "../order-item/dto/request/create-order-item.dto.js";
import { CreateOrderItemInOrderDto } from "../order-item/dto/request/create-order-item-in-order.dto.js";
import type { CartItemDto } from "../cart-item/dto/response/cart-item.dto.js";

@Injectable()
export class OrderService {
  transformCartItemToOrderItems(
    arr: CartItemDto[],
    createdBy: number,
  ): CreateOrderItemInOrderDto[] {
    return arr.map((item) =>
      Object.assign(CreateOrderItemInOrderDto, {
        quantity: item.quantity,
        variantId: item.variantId,
        status: "created",
        createdBy,
      }),
    );
  }

  constructor(private readonly prisma: PrismaService) {}
  async createOrder(createdById: number, order: CreateOrderDto) {
    const update: {} = {};
    return await this.prisma.db.transaction(async (tx) => {
      Object.assign(
        update,
        await tx.orm.public.Order.create({
          createdById,
          status: "created",
          orderItems: (orderitems) =>
            orderitems.create(
              this.transformCartItemToOrderItems(
                order.context.cartItems,
                createdById,
              ),
            ),
        }),
      );
      Object.assign(
        update,
        await tx.orm.public.CartItem.where((p) =>
          p.id.in(order.cartItems),
        ).deleteAll(),
      );
      return update;
    });
  }

  async getOrderById(id: number) {
    return await this.prisma.orm.Order.include("orderItems", (orderItems) =>
      orderItems.include("variant", (variant) => variant.include("product")),
    ).first({ id });
  }

  async updateOrder(id: number, updates: UpdateOrderDto) {
    return await this.prisma.orm.Order.where({ id }).update({
      ...updates,
    });
  }

  async deleteOrder(id: number) {
    return await this.prisma.orm.Order.where({ id }).update({
      deletedAt: new Date(),
    });
  }

  async getUserOrdersById(userId: number) {
    return await this.prisma.orm.Order.where((order) =>
      order.createdById.eq(userId),
    )
      .include("orderItems", (orderItems) =>
        orderItems.include("variant", (variant) =>
          variant.include("product", (product) => product.include("images")),
        ),
      )
      .all();
  }
}
