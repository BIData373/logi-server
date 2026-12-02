import { Body, Controller, Post } from "@nestjs/common";
import { ApiBody, ApiOperation } from "@nestjs/swagger";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { ApiResponse } from "../common/decorators/to-swagger-and-instace.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import { CreateImageDto } from "./dto/request/create-image.dto.js";
import { ImageDto } from "./dto/response/image.dto.js";
import { ImageService } from "./image.service.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
@Controller("images")
export class ImageController {
  constructor(private readonly imageService: ImageService) {}
  @Post()
  @ApiBody({ type: CreateImageDto })
  @ApiOperation({ operationId: "createImage" })
  @ApiResponse(ImageDto)
  async createImage(
    @Body() image: CreateImageDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.imageService.createImage(image, user.id);
  }
}
