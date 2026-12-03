import { createParamDecorator } from "@nestjs/common";
import type { ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import { UserDto } from "../../user/dto/response/user.dto.js";

export const CurrentUser = createParamDecorator(
  (data: string, ctx: ExecutionContext): UserDto => {
    const request: Request = ctx.switchToHttp().getRequest();
    return request.user as UserDto;
  },
);
