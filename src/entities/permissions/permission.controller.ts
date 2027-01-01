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
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiParam } from "@nestjs/swagger";
import { ApiResponseDecorator } from "../common/decorators/api-response.decorator.js";
import { CurrentUser } from "../common/decorators/current-user.decorator.js";
import { GetUserDto } from "../user/dto/request/get-user.dto.js";
import type { UserDto } from "../user/dto/response/user.dto.js";
import { CreatePermissionDto } from "./dto/request/create-permission.dto.js";
import { GetPermissionDto } from "./dto/request/get-permission.dto.js";
import { UpdatePermissionDto } from "./dto/request/update-permission.dto.js";
import { PermissionDto } from "./dto/response/permission.dto.js";
import { IsBiGuard } from "./guard/is-bi.guard.js";
import { PermissionsGuard } from "./guard/permission.guard.js";
import { PermissionService } from "./permission.service.js";

@Controller("permissions")
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @Post("/bi")
  @UseGuards(IsBiGuard)
  @ApiBody({ type: GetUserDto })
  @ApiOperation({ operationId: "createBiPermission" })
  @ApiResponseDecorator(PermissionDto, HttpStatus.CREATED)
  async createBiPermission(
    @CurrentUser() { id }: UserDto,
    @Body() { id: userId }: GetUserDto,
  ) {
    return await this.permissionService.createPermission({ userId }, id, true);
  }

  @Post()
  @UseGuards(PermissionsGuard)
  @ApiBody({ type: CreatePermissionDto })
  @ApiOperation({ operationId: "createPermission" })
  @ApiResponseDecorator(PermissionDto, HttpStatus.CREATED)
  async createPermission(
    @CurrentUser() { id }: UserDto,
    @Body() permission: CreatePermissionDto,
  ) {
    return await this.permissionService.createPermission(permission, id);
  }

  @Get("space/:spaceId")
  @UseGuards(PermissionsGuard)
  @ApiParam({ name: "spaceId", type: Number })
  @ApiOperation({ operationId: "listPermissions" })
  @ApiResponseDecorator([PermissionDto])
  async getAllPermissions(@Param("spaceId") spaceId: number) {
    return await this.permissionService.findAll(spaceId);
  }

  @Delete("/:id/:spaceId")
  @UseGuards(PermissionsGuard)
  @ApiParam({ name: "id", type: Number })
  @ApiParam({ name: "spaceId", type: Number })
  @ApiOperation({ operationId: "deletePermission" })
  @ApiResponseDecorator(PermissionDto)
  async deletePermission(@Param() permission: GetPermissionDto) {
    return await this.permissionService.deletePermission(
      permission.id,
      permission.spaceId,
    );
  }
}
