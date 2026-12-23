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
import { EntityExistsConstraint } from "./entity-exists.decorator.js";

@ValidatorConstraint({ async: true })
@Injectable()
export class IsInSpaceConstraint implements ValidatorConstraintInterface {
  constructor(private readonly entityExists: EntityExistsConstraint) {}
  async validate(id: number, validationArguments?: ValidationArguments) {
    const exists = await this.entityExists.validate(id, validationArguments);

    if (!exists) {
      return false;
    }

    const object = validationArguments?.object as ISpaceUserContext;
    const users = object.context.space.users;

    if (!users.some((u) => u.id === object.context.user.id))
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
      validator: IsInSpaceConstraint,
    });
  };
}
