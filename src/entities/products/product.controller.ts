import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import { CreateProductDto } from "./dto/request/create-product.dto.js";
import { GetProductWithImagesAndVariantsDto } from "./dto/request/get-product-with-images-and-variants.dto.js";
import { GetProductDto } from "./dto/request/get-product.dto.js";
import { UpdateProductDto } from "./dto/request/update-product.dto.js";
import { ProductWithVariantsDto } from "./dto/response/product-with-variant.dto.js";
import { ProductDto } from "./dto/response/product.dto.js";
import { ProductService } from "./product.service.js";
import type { UserDto } from "../user/dto/response/user.dto.js";

@Controller("products")
export class ProductController {
  constructor(private readonly service: ProductService) {}

  @Post()
  @ApiBody({ type: CreateProductDto })
  @ApiOperation({ operationId: "createProduct" })
  @ApiResponseDecorator(ProductDto, HttpStatus.CREATED)
  async createProduct(
    @CurrentUser() user: UserDto,
    @Body() product: CreateProductDto,
  ) {
    return await this.service.createProduct(product, user.id);
  }

  @Get()
  @ApiOperation({ operationId: "getAllProducts" })
  @ApiResponseDecorator([ProductDto])
  async getAllProducts() {
    return await this.service.findAll();
  }

  @Get("/:id")
  @ApiOperation({ operationId: "getProductById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator(ProductWithVariantsDto)
  async getProductById(
    @Param() { context }: GetProductWithImagesAndVariantsDto,
  ) {
    return context.product;
  }

  @ApiBody({ type: UpdateProductDto })
  @ApiParam({ name: "id", type: Number })
  @Patch("/:id")
  @ApiOperation({ operationId: "updateProduct" })
  @ApiResponseDecorator(ProductDto)
  async updateProduct(
    @Param() product: GetProductWithImagesAndVariantsDto,
    @Body() body: UpdateProductDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.service.updateProduct(product, body, user.id);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteProduct" })
  @ApiResponseDecorator(ProductDto)
  async deleteProduct(@Param() product: GetProductDto) {
    return await this.service.deleteProduct(product.id);
  }
}
