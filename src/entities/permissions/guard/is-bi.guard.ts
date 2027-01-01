import { Injectable } from "@nestjs/common";
import type { CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";
import type { SpaceRequest } from "express";
import { PrismaService } from "../../../prisma.service.js";
import { listParents } from "../../spaces/functions/list-parents.js";
import { or } from "@prisma/orm-postgres/orm-client";

@Injectable()
export class IsBiGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const { user } = context.switchToHttp().getRequest<SpaceRequest>();

    return (
      (await this.prisma.orm.Permission.where({
        userId: user.id,
        isBi: true,
      }).first()) != null
    );
  }
}
