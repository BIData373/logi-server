import { ConflictException, Injectable } from "@nestjs/common";
import lodash from "lodash";
import { PrismaService } from "../../prisma.service.js";
import { transformToIdArray } from "../common/functions/transform-array.js";
import type { CreateInventoryDto } from "./dto/request/create-inventory.dto.js";
import type { GetInventoryWithVariantsDto } from "./dto/request/get-inventory-with-variants.dto.js";
import type { UpdateInventoryDto } from "./dto/request/update-inventory.dto.js";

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
    const oldVariants =
      context.inventory.variants?.map((variant) => variant.id) ?? [];
    let variantsToDelete: number[] = [];
    let variantsToAdd: number[] = [];
    if (variants) {
      variantsToDelete = lodash.difference(oldVariants, variants);
      variantsToAdd = lodash.difference(variants, oldVariants);
    }

    return await this.prisma.db.transaction(async (tx) => {
      if (variantsToDelete?.length) {
        await tx.orm.public.Inventory.where({ id }).update({
          variants: (variants) =>
            variants.disconnect(transformToIdArray(variantsToDelete)),
        });
      }

      const updateInventory = await tx.orm.public.Inventory.where({
        id,
      })
        .include("variants")
        .update({
          ...updates,
          updatedById: userId,
          ...(variantsToAdd.length > 0 && {
            variants: (v) => v.connect(transformToIdArray(variantsToAdd)),
          }),
        });

      return updateInventory;
    });
  }

  async deleteInventory(id: number) {
    return await this.prisma.orm.Inventory.where({ id: id }).update({
      deletedAt: new Date(),
    });
  }
}
