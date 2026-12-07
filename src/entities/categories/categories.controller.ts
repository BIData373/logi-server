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
import { ApiResponse } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CategoriesService } from "./categories.service.js";
import { CreateCategoryDto } from "./dto/request/create-category.dto.js";
import { GetCategoryWithImageDto } from "./dto/request/get-category-with-Image.dto.js";
import { GetCategoryDto } from "./dto/request/get-category.dto.js";
import { UpdateCategoryDto } from "./dto/request/update-category.dto.js";
import { CategoryWithImageDto } from "./dto/response/category-with-image.dto.js";
import { CategoryDto } from "./dto/response/category.dto.js";

@Controller("categories")
export class CategoriesController {
  constructor(private readonly categoryService: CategoriesService) {}

  @Post()
  @ApiBody({ type: CreateCategoryDto })
  @ApiOperation({ operationId: "createCategory" })
  @ApiResponse(CategoryDto, false, 201)
  async createCategory(
    @Body() category: CreateCategoryDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.categoryService.createCategory(category, user.id);
  }

  @Get("/:id")
  @ApiOperation({ operationId: "getCategoryById" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse(CategoryWithImageDto)
  async getCategoryById(@Param() category: GetCategoryWithImageDto) {
    return category.context;
  }

  @Get()
  @ApiOperation({ operationId: "getAllCategories" })
  @ApiResponse(CategoryWithImageDto, true)
  async getAll() {
    return this.categoryService.getAll();
  }

  @Patch("/:id")
  @ApiBody({ type: UpdateCategoryDto })
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "updateCategory" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse(CategoryWithImageDto)
  async updateCategory(
    @Param() category: GetCategoryDto,
    @Body() newCategory: UpdateCategoryDto,
  ) {
    return await this.categoryService.updateCategory(category.id, newCategory);
  }

  @Delete("/:id")
  @ApiParam({ name: "id", type: Number })
  @ApiOperation({ operationId: "deleteCategory" })
  @ApiResponse(CategoryDto)
  async deleteCategory(@Param() category: GetCategoryDto) {
    return await this.categoryService.deleteCategory(category.id);
  }
}
