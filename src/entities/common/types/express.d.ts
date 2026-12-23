import { Account } from "src/account/account.entity";
import type { UserDto } from "../../user/dto/response/user.dto";
import type { SpaceDto } from "../../spaces/dto/response/space.dto";

declare module "express" {
  interface Request {
    user: UserDto;
  }
  interface SpaceRequest extends Request {
    params: { spaceId: number };
  }
}
