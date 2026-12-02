import { Injectable } from "@nestjs/common";
import { CreateVariantDto } from "./dto/request/create-variant.dto.js";
import { PrismaService } from "../../prisma.service.js";
import type { UpdateVariantDto } from "./dto/request/update-variant.dto.js";

@Injectable()
export class VariantService {
  constructor(private readonly prisma: PrismaService) {}

  async createVariant(variant: CreateVariantDto, createdById: number) {
    return await this.prisma.orm.Variant.create({
      createdById,
      ...variant,
    });
  }

  async updateVariant(
    id: number,
    updates: UpdateVariantDto,
    updatedById: number,
  ) {
    return await this.prisma.orm.Variant.where({ id: id }).update({
      ...updates,
      updatedById,
    });
  }

  async deleteVariant(id: number) {
    return await this.prisma.orm.Variant.where({ id: id }).update({
      deletedAt: new Date(),
    });
  }
}
