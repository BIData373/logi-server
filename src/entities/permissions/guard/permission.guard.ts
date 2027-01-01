import type { CanActivate, ExecutionContext } from "@nestjs/common";
import { Injectable } from "@nestjs/common";
import { or } from "@prisma/orm-postgres/orm-client";
import type { SpaceRequest } from "express";
import { PrismaService } from "../../../prisma.service.js";
import { listParents } from "../../spaces/functions/list-parents.js";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { user, params, body } = context
      .switchToHttp()
      .getRequest<SpaceRequest>();
    const spaceId = params?.spaceId ?? body?.spaceId;

    if (!Number.isInteger(Number(spaceId))) {
      return false;
    }
    if (spaceId) {
      const parents = (await listParents(this.prisma, spaceId)).map(
        (item) => item.id,
      );
      return (
        (await this.prisma.orm.Permission.where({ userId: user.id })
          .where((p) => or(p.isBi.eq(true), p.spaceId.in(parents)))
          .first()) != null
      );
    }
    return false;
  }
}
