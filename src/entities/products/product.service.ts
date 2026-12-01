import { Inject, Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service.js";
import { transformToIdArray } from "../common/functions/transform-array.js";
import type { UpdateProductDto } from "./dto/request/update-product.dto.js";
import type { CreateProductDto } from "./dto/request/create-product.dto.js";
import type { GetProductDto } from "./dto/request/get-product.dto.js";
import type { GetProductWithImagesDto } from "./dto/request/get-product-with-images.dto.js";
import { createPublicKey } from "node:crypto";

@Injectable()
export class ProductService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return await this.prisma.orm.Product.include("images").all();
  }

  async createProduct(
    { imagesToAdd, ...product }: CreateProductDto,
    id: number,
  ) {
    return await this.prisma.orm.Product.create({
      createdBy: id,
      ...product,
      images: (images) => images.connect(transformToIdArray(imagesToAdd)),
    });
  }

  async updateProduct(
    { id, context }: GetProductWithImagesDto,
    { images: newimages, ...updates }: UpdateProductDto,
    userId: number,
  ) {
    const diff = (array1: number[], array2: number[]) =>
      array1.filter((item) => !array2.includes(item));

    let update;
    let oldImages: number[] = [];

    if (context.product.images)
      oldImages = context.product.images.map((image) => image.id) ?? [];

    let imagesToDelete: number[] = [];
    let imagesToAdd: number[] = [];
    if (newimages) {
      imagesToDelete = diff(oldImages, newimages);
      imagesToAdd = diff(newimages, oldImages);
    }

    await this.prisma.db.transaction(async (tx) => {
      update = await tx.orm.public.Product.where({ id }).update({
        ...updates,
        updatedBy: userId,
      });

      if (imagesToDelete?.length)
        update = await tx.orm.public.Product.where({ id }).update({
          images: (images) =>
            images.disconnect(transformToIdArray(imagesToDelete)),
        });

      if (imagesToAdd.length)
        update = await tx.orm.public.Product.where({ id })
          .include("images")
          .update({
            images: (images) => images.connect(transformToIdArray(imagesToAdd)),
          });
    });
    return update;
  }

  async deleteProduct(id: number) {
    new Date();
    let update;
    update = await this.prisma.orm.Product.where({ id: id }).update({
      deletedAt: new Date(),
    });
    return update;
  }
}
