import { Injectable } from "@nestjs/common";
import { CreateSpaceDto } from "./dto/request/create-space.dto.js";
import { PrismaService } from "../../prisma.service.js";
import { GetSpaceWithRelationsDto } from "./dto/request/get-space-with-relations.dto.js";
import { UpdateSpaceDto } from "./dto/request/update-space.dto.js";
import lodash from "lodash";
import { transformToIdArray } from "../common/functions/transform-array.js";

@Injectable()
export class SpacesService {
  constructor(private readonly prisma: PrismaService) {}
  async create(
    { parentSpace: parentSpaceId, image, ...space }: CreateSpaceDto,
    createdById: number,
  ) {
    return await this.prisma.orm.Space.create({
      createdById,
      ...space,
      imageId: image,
      users: (users) => users.connect({ id: createdById }),
      parentSpace: (parentSpace) => parentSpace.connect({ id: parentSpaceId }),
    });
  }

  async findAll() {
    return await this.prisma.orm.Space.include("image")
      .include("users")
      .include("parentSpace")
      .include("childSpaces")
      .all();
  }

  async update(
    { id, context }: GetSpaceWithRelationsDto,
    { users, image: imageId, parentSpace, ...updates }: UpdateSpaceDto,
    userId: number,
  ) {
    let update;
    const oldUsers = context.space.users?.map((user) => user.id) ?? [];
    let usersToDelete: number[] = [];
    let usersToAdd: number[] = [];
    if (users) {
      usersToDelete = lodash.difference(oldUsers, users);
      usersToAdd = lodash.difference(users, oldUsers);
    }

    await this.prisma.db.transaction(async (tx) => {
      update = await tx.orm.public.Space.where({ id }).update({
        ...updates,
        updatedById: userId,
        imageId,
      });
      if (usersToDelete?.length) {
        update = await tx.orm.public.Space.where({ id }).update({
          users: (user) => user.disconnect(transformToIdArray(usersToDelete)),
        });
      }

      if (usersToAdd.length) {
        update = await tx.orm.public.Space.where({ id })
          .include("users")
          .update({
            users: (users) => users.connect(transformToIdArray(usersToAdd)),
          });
      }
    });
    return update;
  }

  async delete(id: number) {
    return await this.prisma.orm.Space.where({ id: id }).update({
      deletedAt: new Date(),
    });
  }
}
