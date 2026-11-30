import { Allow } from "class-validator";

export class GetContextDto<T extends object = Record<string, unknown>> {
  @Allow()
  context: T = {} as T;
}
