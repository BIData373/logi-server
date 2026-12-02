import { Account } from "src/account/account.entity";
import type { UserDto } from "../../user/dto/response/user.dto";

declare module "express" {
  interface Request {
    user: UserDto;
  }
}
