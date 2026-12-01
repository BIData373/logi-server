import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { GetParamsDecerator } from "../common/decorators/get-params.decorator.js";
import { ApiResponse } from "../common/decorators/to-swagger-and-instace.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import { CreateProductDto } from "./dto/request/create-product.dto.js";
import { GetProductDto } from "./dto/request/get-product.dto.js";
import { UpdateProductDto } from "./dto/request/update-product.dto.js";
import { ProductDto } from "./dto/response/product.dto.js";
import { ProductService } from "./product.service.js";
import { ProductWithVariantsDto } from "./dto/response/product-with-variant.dto.js";
import { CurrentUserId } from "../common/decorators/current-user-id.decorator.js";
import { GetProductWithImagesDto } from "./dto/request/get-product-with-images.dto.js";
import { GetProductWithImagesAndVariantsDto } from "./dto/request/get-product-with-images-and-variants.dto.js";

@Controller("products")
export class ProductController {
  constructor(private readonly service: ProductService) {}

  @Post()
  @ApiBody({ type: CreateProductDto })
  @ApiOperation({ operationId: "createProduct" })
  @ApiResponse(ProductDto)
  async createProduct(
    @CurrentUserId() user: GetUserDto,
    @Body() product: CreateProductDto,
  ) {
    return await this.service.createProduct(product, user.id);
  }

  @Get()
  @ApiOperation({ operationId: "getAllProducts" })
  @ApiResponse(ProductDto, true)
  async getAllProducts() {
    return await this.service.findAll();
  }

  @Get("/:id")
  @ApiOperation({ operationId: "getProductById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse(ProductWithVariantsDto)
  async getProductById(
    @Param() { context }: GetProductWithImagesAndVariantsDto,
  ) {
    return context.product;
  }

  @ApiBody({ type: UpdateProductDto })
  @ApiParam({ name: "id", type: Number })
  @Patch("/:id")
  @ApiOperation({ operationId: "updateProduct" })
  @ApiResponse(ProductDto)
  async updateProduct(
    @Param() product: GetProductWithImagesAndVariantsDto,
    @Body() body: UpdateProductDto,
    @CurrentUserId() user: GetUserDto,
  ) {
    return await this.service.updateProduct(product, body, user.id);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteProduct" })
  @ApiResponse(ProductDto)
  async deleteProduct(@Param() product: GetProductDto) {
    return await this.service.deleteProduct(product.id);
  }
}
