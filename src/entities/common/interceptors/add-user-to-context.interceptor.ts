import { ClassConstructor } from "class-transformer";
import { CurrentUserDto } from "../../entities/user/dto/response/current-user.dto";
import { DtoToAdd, RequestTarget } from "../functions/transform";

const fields: RequestTarget[] = ["params", "query", "body"];

const dtosToAdd = fields.map((to) => ({
  from: "user",
  to: `${to}.context.user`,
  dto: ,
})) as unknown as DtoToAdd<ClassConstructor<Object>>[];

export class AddUserToContextInterceptor extends CopyDtosInRequest(
  ...dtosToAdd,
) {}
