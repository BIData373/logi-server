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
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CategoriesService } from "./categories.service.js";
import { CreateCategoryDto } from "./dto/request/create-category.dto.js";
import { GetCategoryDto } from "./dto/request/get-category.dto.js";
import { UpdateCategoryDto } from "./dto/request/update-category.dto.js";
import { CategoryWithImageDto } from "./dto/response/category-with-image.dto.js";
import { CategoryDto } from "./dto/response/category.dto.js";
import type { GetCategoryWithImageDto } from "./dto/request/get-category-with-image.dto.js";

@Controller("categories")
export class CategoriesController {
  constructor(private readonly categoryService: CategoriesService) {}

  @Post()
  @ApiBody({ type: CreateCategoryDto })
  @ApiOperation({ operationId: "createCategory" })
  @ApiResponseDecorator(CategoryDto, HttpStatus.CREATED)
  async createCategory(
    @Body() category: CreateCategoryDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.categoryService.createCategory(category, user.id);
  }

  @Get("/:id")
  @ApiOperation({ operationId: "getCategory" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponseDecorator(CategoryWithImageDto)
  async getCategoryById(@Param() category: GetCategoryWithImageDto) {
    return category.context;
  }

  @Get()
  @ApiOperation({ operationId: "listCategories" })
  @ApiResponseDecorator([CategoryWithImageDto])
  async getAll() {
    return this.categoryService.getAll();
  }

  @Patch("/:id")
  @ApiBody({ type: UpdateCategoryDto })
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "updateCategory" })
  @ApiResponseDecorator(CategoryWithImageDto)
  async updateCategory(
    @Param() category: GetCategoryDto,
    @Body() newCategory: UpdateCategoryDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.categoryService.updateCategory(
      category.id,
      newCategory,
      user.id,
    );
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteCategory" })
  @ApiResponseDecorator(CategoryDto)
  async deleteCategory(
    @Param() category: GetCategoryDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.categoryService.deleteCategory(category.id);
  }
}
