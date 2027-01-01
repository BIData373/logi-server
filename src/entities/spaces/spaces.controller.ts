import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { AddUserToContext } from "../common/interceptors/add-user-to-context.interceptor.js";
import { IsBiGuard } from "../permissions/guard/is-bi.guard.js";
import { PermissionsGuard } from "../permissions/guard/permission.guard.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CreateSpaceDto } from "./dto/request/create-space.dto.js";
import { GetAuthorizedSpaceDto } from "./dto/request/get-autorized-space.dto.js";
import { GetSpaceWithRelationsDto } from "./dto/request/get-space-with-relations.dto.js";
import { GetSpaceDto } from "./dto/request/get-space.dto.js";
import { UpdateSpaceDto } from "./dto/request/update-space.dto.js";
import { SpaceDto } from "./dto/response/space.dto.js";
import { SpacesService } from "./spaces.service.js";

@Controller("spaces")
export class SpacesController {
  constructor(private readonly spacesService: SpacesService) {}
  @Post()
  @ApiBody({ type: CreateSpaceDto })
  @ApiOperation({ operationId: "createSpace" })
  @ApiResponseDecorator(SpaceDto, HttpStatus.CREATED)
  async create(@CurrentUser() user: UserDto, @Body() space: CreateSpaceDto) {
    return await this.spacesService.create(space, user.id);
  }

  @Get()
  @ApiOperation({ operationId: "listSpaces" })
  @ApiResponseDecorator([SpaceDto])
  async getAll() {
    return await this.spacesService.findAll();
  }

  @Get(":spaceId")
  @UseInterceptors(AddUserToContext)
  @ApiParam({ name: "spaceId", type: Number })
  @ApiOperation({ operationId: "getSpace" })
  @ApiResponseDecorator(SpaceDto)
  async getSpace(@Param() space: GetAuthorizedSpaceDto) {
    return await space.context.space;
  }

  @Patch("/:spaceId")
  @UseGuards(PermissionsGuard)
  @ApiBody({ type: UpdateSpaceDto })
  @ApiParam({ name: "spaceId", type: Number })
  @ApiOperation({ operationId: "updateSpace" })
  @ApiResponseDecorator(SpaceDto)
  async update(
    @Param() space: GetSpaceWithRelationsDto,
    @Body() body: UpdateSpaceDto,
    @CurrentUser() { id }: UserDto,
  ) {
    return await this.spacesService.update(space, body, id);
  }

  @Delete("/:spaceId")
  @UseGuards(IsBiGuard)
  @ApiParam({ name: "spaceId", type: Number })
  @ApiOperation({ operationId: "deleteSpace" })
  @ApiResponseDecorator(SpaceDto)
  async delete(@Param() space: GetSpaceDto) {
    return await this.spacesService.delete(space.spaceId);
  }
}
