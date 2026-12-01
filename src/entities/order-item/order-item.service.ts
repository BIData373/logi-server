import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import { CreateOrderItemDto } from "./dto/request/create-order-item.dto.js";
import { UpdateOrderItemDto } from "./dto/request/update-order-item.dto.js";

@Injectable()
export class OrderItemService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrderItem(orderItem: CreateOrderItemDto, createdBy: number) {
    return await this.prisma.orm.OrderItem.create({
      ...orderItem,
      createdBy,
      status: "created",
    });
  }

  async updateOrderItem(
    id: number,
    { status, ...updates }: UpdateOrderItemDto,
  ) {
    const update = await this.prisma.orm.OrderItem.where({ id }).update({
      ...updates,
      updatedAt: new Date(),
      status: String(status),
    });
    return update;
  }

  async deleteOrderItem(id: number) {
    const update = await this.prisma.orm.OrderItem.where({ id }).update({
      deletedAt: new Date(),
    });
    return update;
  }
}
