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
      status: String(Status.Created),
    });
  }

  async updateOrderItem(
    id: number,
    { status, ...updates }: UpdateOrderItemDto,
  ) {
    return await this.prisma.orm.OrderItem.where({ id }).update({
      ...updates,
      status: String(status),
    });
  }

  async deleteOrderItem(id: number) {
    return await this.prisma.orm.OrderItem.where({ id }).update({
      deletedAt: new Date(),
    });
  }
}
