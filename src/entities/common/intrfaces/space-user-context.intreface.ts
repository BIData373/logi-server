import type { ISpaceContext } from "../../spaces/interfaces/space-context.interface";
import type { IUserContext } from "../../user/interfaces/user-context.interface";
import type { IContext } from "./context.interface";

export interface ISpaceUserContext extends IContext<
  ISpaceContext & IUserContext
> {}
