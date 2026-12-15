import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { UpdateOrderDto } from "./dto/request/update-order.dto.js";

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService) {}
  async createOrder(createdById: number) {
    return await this.prisma.orm.Order.create({
      createdById,
      status: "created",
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
