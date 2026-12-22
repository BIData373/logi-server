import { ForbiddenException, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { UpdateOrderDto } from "./dto/request/update-order.dto.js";
import type { CreateOrderDto } from "./dto/request/create-order.dto.js";
import { CreateOrderItemDto } from "../order-item/dto/request/create-order-item.dto.js";
import type { CartItemDto } from "../cart-item/dto/response/cart-item.dto.js";
import type { CreateOrderItemInOrderInterface } from "../order-item/interface/create-order-item-in-order.interface.js";

@Injectable()
export class OrderService {
  transformCartItemToOrderItems(
    cartItems: CartItemDto[],
    createdBy: number,
  ): CreateOrderItemInOrderInterface[] {
    return cartItems.map(
      ({ quantity, variantId, createdById: cartItemCreatedBy }) => {
        if (cartItemCreatedBy === createdBy)
          return {
            quantity,
            variantId,
            status: "created",
            createdBy,
          };
        throw new ForbiddenException("user not own cart items");
      },
    );
  }

  constructor(private readonly prisma: PrismaService) {}
  async createOrder(createdById: number, order: CreateOrderDto) {
    return await this.prisma.db.transaction(async (tx) => {
      const createdOrder = await tx.orm.public.Order.create({
        createdById,
        status: "created",
        spaceId: order.spaceId,
        orderItems: (orderItems) =>
          orderItems.create(
            this.transformCartItemToOrderItems(
              order.context.cartItems,
              createdById,
            ),
          ),
      });
      await tx.orm.public.CartItem.where((p) =>
        p.id.in(order.cartItems),
      ).deleteAll();
      return createdOrder;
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
    const result = await this.prisma.db.transaction(async (tx) => {
      tx.orm.public.OrderItem.where({ orderId: id }).updateAll({
        deletedAt: new Date(),
      });

      return await tx.orm.public.Order.where({ id }).update({
        deletedAt: new Date(),
      });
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
