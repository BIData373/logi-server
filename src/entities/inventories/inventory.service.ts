import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import { transformToIdArray } from "../common/functions/transform-array.js";
import type { UpdateInventoryDto } from "./dto/request/update-inventory.dto.js";
import type { CreateInventoryDto } from "./dto/request/create-inventory.dto.js";
import type { GetInventoryDto } from "./dto/request/get-inventory.dto.js";
import lodash from "lodash";
import type { GetInventoryWithVariantsDto } from "./dto/request/get-inventory-with-variants.dto.js";

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.orm.Inventory.include("variants").all();
  }

  async createInventory(
    { variants: variantsToAdd, ...inventory }: CreateInventoryDto,
    createdById: number,
  ) {
    if (!Array.isArray(variantsToAdd)) variantsToAdd = [];
    return await this.prisma.orm.Inventory.create({
      createdById,
      ...inventory,
      variants: (variants) =>
        variants.connect(transformToIdArray(variantsToAdd)),
    });
  }

  async updateInventory(
    { id, context }: GetInventoryWithVariantsDto,
    { variants, ...updates }: UpdateInventoryDto,
    userId: number,
  ) {
    const update = {};
    const oldvariants =
      context.inventory.variants?.map((variant) => variant.id) ?? [];

    let variantsToDelete: number[] = [];
    let variantsToAdd: number[] = [];
    if (variants) {
      variantsToDelete = lodash.difference(oldvariants, variants);
      variantsToAdd = lodash.difference(variants, oldvariants);
    }

    await this.prisma.db.transaction(async (tx) => {
      Object.assign(
        update,
        await tx.orm.public.Inventory.where({ id }).update({
          ...updates,
          updatedById: userId,
        }),
      );

      if (variantsToDelete?.length) {
        Object.assign(
          update,
          await tx.orm.public.Inventory.where({ id }).update({
            variants: (variants) =>
              variants.disconnect(transformToIdArray(variantsToDelete)),
          }),
        );
      }

      if (variantsToAdd.length) {
        Object.assign(
          update,
          await tx.orm.public.Inventory.where({ id })
            .include("variants")
            .update({
              variants: (variants) =>
                variants.connect(transformToIdArray(variantsToAdd)),
            }),
        );
      }
    });
    return update;
  }

  async deleteInventory(id: number) {
    return await this.prisma.orm.Inventory.where({ id: id }).update({
      deletedAt: new Date(),
    });
  }
}
