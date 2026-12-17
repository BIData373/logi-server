import { ForbiddenException, Injectable } from "@nestjs/common";
import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from "class-validator";
import type { ISpaceUserContext } from "../intrfaces/space-user-context.intreface.js";
import type { Relations } from "../types/relation-name.type.js";
import { entityExistsConstraint } from "./entity-exists.decorator.js";
type ModelAccessor = {
  first(filter: { id: number }): Promise<unknown | null>;
  include(object: string): ModelAccessor;
};
@ValidatorConstraint({ async: true })
@Injectable()
export class isInSpaceConstraint implements ValidatorConstraintInterface {
  constructor(private readonly entityExists: entityExistsConstraint) {}
  async validate(id: number, validationArguments?: ValidationArguments) {
    const exists = await this.entityExists.validate(id, validationArguments);

    if (!exists) {
      return false;
    }

    const object = validationArguments?.object as ISpaceUserContext;
    const users = object.context.space.users;

    if (
      object.context.space.users.length === 0 ||
      !users.some((u) => u.id === object.context.user.id)
    )
      throw new ForbiddenException("user not in space");
    else return true;
  }

  defaultMessage(validationArguments?: ValidationArguments): string {
    return `Space (${validationArguments?.value}) does not exist`;
  }
}

export function IsUserInSpace(
  spaceRelations: Relations<"Space">[] = [],
  options?: ValidationOptions,
) {
  const relations = spaceRelations.includes("users")
    ? spaceRelations
    : [...spaceRelations, "users"];

  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options,
      constraints: ["Space", relations], // אותו פורמט ש-entityExistsConstraint מצפה לו
      validator: isInSpaceConstraint,
    });
  };
}
