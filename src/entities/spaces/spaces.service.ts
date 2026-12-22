import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateSpaceDto } from "./dto/request/create-space.dto.js";
import { PrismaService } from "../../prisma.service.js";
import { GetSpaceWithRelationsDto } from "./dto/request/get-space-with-relations.dto.js";
import { UpdateSpaceDto } from "./dto/request/update-space.dto.js";
import lodash from "lodash";
import { transformToIdArray } from "../common/functions/transform-array.js";
import type { PostgresTransactionContext } from "@prisma/orm-postgres/runtime";
import type { Contract } from "@prisma/composer";
import type { softDeleteCollection } from "../../prisma/soft-delete-collection.js";

@Injectable()
export class SpacesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    { context, parentSpaceId, ...space }: CreateSpaceDto,
    createdById: number,
  ) {
    if (context?.parentSpace?.parentSpace)
      throw new BadRequestException("more then 2 levels");
    return await this.prisma.orm.Space.create({
      createdById,
      ...space,
      users: (users) => users.connect({ id: createdById }),
      parentSpaceId: typeof parentSpaceId === "number" ? parentSpaceId : null,
    });
  }

  async findAll() {
    return await this.prisma.orm.Space.include("image")
      .include("users")
      .include("childSpaces")
      .all();
  }

  async wouldCreateCycle(
    parentId: number,
    childId: number,
    reverse: boolean = false,
  ) {
    if (parentId === childId) return true;
    const spaceCheck = this.prisma.db.raw.sql`WITH RECURSIVE ancestors AS (
      SELECT id, "parent_space_id"
      FROM "spaces"
      WHERE id = ${parentId}

      UNION ALL

      SELECT c.id, c."parent_space_id"
      FROM "spaces" c
      INNER JOIN ancestors a ON c.id = a."parent_space_id"
    )
    SELECT EXISTS (
      SELECT 1 FROM ancestors WHERE id = ${childId}
    ) AS found;`
      .returnsRow({ found: "pg/bool@1" })
      .build();
    return Boolean((await this.prisma.db.query(spaceCheck))[0].found);
  }

  async update(
    { id, context }: GetSpaceWithRelationsDto,
    { users, imageId, ...updates }: UpdateSpaceDto,
    userId: number,
  ) {
    if (
      updates.parentSpaceId &&
      (await this.wouldCreateCycle(updates.parentSpaceId, id))
    )
      throw new BadRequestException(
        "cant put  a child as parent of the same space",
      );
    let update;
    const oldUsers = context.space.users?.map((user) => user.id) ?? [];
    let usersToDelete: number[] = [];
    let usersToAdd: number[] = [];
    if (users) {
      usersToDelete = lodash.difference(oldUsers, users);
      usersToAdd = lodash.difference(users, oldUsers);
    }

    await this.prisma.db.transaction(async (tx) => {
      if (usersToDelete?.length) {
        update = await tx.orm.public.Space.where({ id }).update({
          users: (user) => user.disconnect(transformToIdArray(usersToDelete)),
        });
      }

      if (usersToAdd.length) {
        update = await tx.orm.public.Space.where({ id }).update({
          users: (users) => users.connect(transformToIdArray(usersToAdd)),
        });
      }
      update = await tx.orm.public.Space.where({ id })
        .include("users")
        .update({
          ...updates,
          updatedById: userId,
          imageId,
        });
    });
    return update;
  }

  async delete(id: number) {
    return await this.prisma.orm.Space.where({ id }).update({
      deletedAt: new Date(),
    });
  }
}
