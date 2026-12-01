import { Body, Controller, Post } from "@nestjs/common";
import { ApiBody, ApiOperation } from "@nestjs/swagger";
import { CurrentUserId } from "../common/decorators/current-user-id.decorator.js";
import { ApiResponse } from "../common/decorators/to-swagger-and-instace.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import { CreateImageDto } from "./dto/request/create-image.dto.js";
import { ImageDto } from "./dto/response/image.dto.js";
import { ImageService } from "./image.service.js";
@Controller("images")
export class ImageController {
  constructor(private readonly imageService: ImageService) {}
  @Post()
  @ApiBody({ type: CreateImageDto })
  @ApiOperation({ operationId: "createImage" })
  @ApiResponse(ImageDto)
  async createImage(
    @Body() image: CreateImageDto,
    @CurrentUserId() user: GetUserDto,
  ) {
    return await this.imageService.createImage(image, user.id);
  }
}
