import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import { transformToIdArray } from "../common/functions/transform-array.js";
import type { UpdateProductDto } from "./dto/request/update-product.dto.js";
import type { CreateProductDto } from "./dto/request/create-product.dto.js";
import type { GetProductDto } from "./dto/request/get-product.dto.js";
import type { GetProductWithImagesDto } from "./dto/request/get-product-with-images.dto.js";
import lodash from "lodash";

@Injectable()
export class ProductService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.orm.Product.include("images").all();
  }

  async createProduct(
    { images: imagesToAdd, ...product }: CreateProductDto,
    createdById: number,
  ) {
    return await this.prisma.orm.Product.create({
      createdById,
      ...product,
      images: (images) => images.connect(transformToIdArray(imagesToAdd)),
    });
  }

  async updateProduct(
    { id, context }: GetProductWithImagesDto,
    { images, ...updates }: UpdateProductDto,
    userId: number,
  ) {
    let update;
    const oldImages = context.product.images?.map((image) => image.id) ?? [];

    let imagesToDelete: number[] = [];
    let imagesToAdd: number[] = [];
    if (images) {
      imagesToDelete = lodash.difference(oldImages, images);
      imagesToAdd = lodash.difference(images, oldImages);
    }

    await this.prisma.db.transaction(async (tx) => {
      update = await tx.orm.public.Product.where({ id }).update({
        ...updates,
        updatedById: userId,
      });

      if (imagesToDelete?.length) {
        update = await tx.orm.public.Product.where({ id }).update({
          images: (images) =>
            images.disconnect(transformToIdArray(imagesToDelete)),
        });
      }

      if (imagesToAdd.length) {
        update = await tx.orm.public.Product.where({ id })
          .include("images")
          .update({
            images: (images) => images.connect(transformToIdArray(imagesToAdd)),
          });
      }
    });
    return update;
  }

  async deleteProduct(id: number) {
    return await this.prisma.orm.Product.where({ id: id }).update({
      deletedAt: new Date(),
    });
  }
}
