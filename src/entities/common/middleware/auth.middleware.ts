import { Injectable, type NestMiddleware } from "@nestjs/common";
import type { Request, Response, NextFunction } from "express";
import { CreateUserDto } from "../../user/dto/request/create-user.dto";
import { UserService } from "../../user/user.service.js";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly userService: UserService) {}
  async use(req: Request, _res: Response, next: NextFunction) {
    // TODO - return UserDto, not User
    const user = {
      name: "nir",
      email: "didi@g.com",
      username: "dd",
    };
    req.user = await this.userService.upsertUser(user);
    next();
  }
}
