import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import type { CreatePermissionDto } from "./dto/request/create-permission.dto.js";
import type { UpdatePermissionDto } from "./dto/request/update-permission.dto.js";
import { listParents } from "../spaces/functions/list-parents.js";

@Injectable()
export class PermissionService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(spaceId: number) {
    const parents = await listParents(this.prisma, spaceId);
    return await this.prisma.orm.Permission.where((p) =>
      p.spaceId.in(parents.map((p) => p.id)),
    ).all();
  }

  async createPermission(
    {
      userId,
      spaceId,
    }: Omit<CreatePermissionDto, "spaceId"> & { spaceId?: number },
    createdById: number,
    isBi = false,
  ) {
    return await this.prisma.orm.Permission.create({
      createdById,
      isBi,
      userId,
      spaceId,
    });
  }

  async updatePermission(
    id: number,
    updates: UpdatePermissionDto,
    updatedById: number,
  ) {
    return await this.prisma.orm.Permission.where({ id }).update({
      ...updates,
      updatedById,
    });
  }

  async deletePermission(id: number, spaceId: number) {
    return await this.prisma.orm.Permission.where({ id, spaceId }).delete();
  }
}
