import { BadRequestException, Injectable } from "@nestjs/common";
import lodash from "lodash";
import { PrismaService } from "../../prisma.service.js";
import { transformToIdArray } from "../common/functions/transform-array.js";
import { CreateSpaceDto } from "./dto/request/create-space.dto.js";
import { GetSpaceWithRelationsDto } from "./dto/request/get-space-with-relations.dto.js";
import { UpdateSpaceDto } from "./dto/request/update-space.dto.js";
import { listParents } from "./functions/list-parents.js";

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
      ...(parentSpaceId && { parentSpaceId }),
    });
  }

  async findAll() {
    return await this.prisma.orm.Space.include("image")
      .include("users")
      .include("childSpaces")
      .all();
  }

  async getSpace(spaceId: number) {
    return await this.prisma.orm.Space.include("image")
      .include("inventory", (inventory) => inventory.include("variants"))
      .include("childSpaces")
      .where({ id: spaceId })
      .first();
  }

  async wouldCreateCycle(parentId: number, childId: number) {
    const list = await listParents(this.prisma, parentId);
    return Boolean(list.find((item) => item.id === childId));
  }

  async update(
    { spaceId: id, context }: GetSpaceWithRelationsDto,
    { context: updatesContexts, users, imageId, ...updates }: UpdateSpaceDto,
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
