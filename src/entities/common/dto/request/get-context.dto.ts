import { Allow } from "class-validator";
import type { IContext } from "../../intrfaces/context.interface";

export class GetContextDto<T> implements IContext<T> {
  @Allow()
  context: T = {} as T;
}
