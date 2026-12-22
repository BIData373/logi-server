import { Body, Controller, HttpStatus, Post } from "@nestjs/common";
import { ApiBody, ApiOperation } from "@nestjs/swagger";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CreateUserDto } from "./dto/request/create-user.dto.js";
import { UserDto } from "./dto/response/user.dto.js";
import { UserService } from "./user.service.js";

@Controller("users")
export class UserController {
  constructor(private readonly service: UserService) {}
  @Post()
  @ApiOperation({ operationId: "createUser" })
  @ApiBody({ type: CreateUserDto })
  @ApiResponseDecorator(UserDto, HttpStatus.CREATED)
  async createUser(@Body() user: CreateUserDto) {
    return await this.service.createUser(user);
  }
}
