import { Body, Controller, HttpStatus, Post } from "@nestjs/common";
import { ApiBody, ApiOperation } from "@nestjs/swagger";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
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
  @ApiResponseDecorator(ImageDto, HttpStatus.CREATED)
  async createImage(
    @Body() image: CreateImageDto,
    @CurrentUser() user: UserDto,
  ) {
    return await this.imageService.createImage(image, user.id);
  }
}
