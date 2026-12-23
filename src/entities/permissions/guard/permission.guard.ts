import { Injectable } from "@nestjs/common";
import type { CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";
import type { SpaceRequest } from "express";
import { PrismaService } from "../../../prisma.service.js";
import { listParents } from "../../spaces/functions/list-parents.js";
import { or } from "@prisma/orm-postgres/orm-client";

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { user, params, body } = context
      .switchToHttp()
      .getRequest<SpaceRequest>();
    const spaceId = params?.spaceId ?? body?.spaceId;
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
