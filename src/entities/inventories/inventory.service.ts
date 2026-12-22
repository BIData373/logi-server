import { ConflictException, Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import { transformToIdArray } from "../common/functions/transform-array.js";
import type { UpdateInventoryDto } from "./dto/request/update-inventory.dto.js";
import type { CreateInventoryDto } from "./dto/request/create-inventory.dto.js";
import type { GetInventoryDto } from "./dto/request/get-inventory.dto.js";
import lodash, { update } from "lodash";
import type { GetInventoryWithVariantsDto } from "./dto/request/get-inventory-with-variants.dto.js";

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.orm.Inventory.include("variants").all();
  }

  async createInventory(
    { context, variants: variantsToAdd, ...inventory }: CreateInventoryDto,
    createdById: number,
  ) {
    if (context?.space?.inventory)
      throw new ConflictException("only one inventory per space");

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
    const oldvariants =
      context.inventory.variants?.map((variant) => variant.id) ?? [];

    let variantsToDelete: number[] = [];
    let variantsToAdd: number[] = [];
    if (variants) {
      variantsToDelete = lodash.difference(oldvariants, variants);
      variantsToAdd = lodash.difference(variants, oldvariants);
    }

    return await this.prisma.db.transaction(async (tx) => {
      const updateInventory = await tx.orm.public.Inventory.where({
        id,
      }).update({
        ...updates,
        updatedById: userId,
      });

      let removedVariants;
      if (variantsToDelete?.length) {
        removedVariants = await tx.orm.public.Inventory.where({ id }).update({
          variants: (variants) =>
            variants.disconnect(transformToIdArray(variantsToDelete)),
        });
      }

      let addedVariants;
      if (variantsToAdd.length) {
        addedVariants = await tx.orm.public.Inventory.where({ id })
          .include("variants")
          .update({
            variants: (variants) =>
              variants.connect(transformToIdArray(variantsToAdd)),
          });
      }

      return { ...addedVariants, ...removedVariants, ...updateInventory };
    });
  }

  async deleteInventory(id: number) {
    return await this.prisma.orm.Inventory.where({ id: id }).update({
      deletedAt: new Date(),
    });
  }
}
