import { Injectable } from "@nestjs/common";
import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from "class-validator";
import { PrismaService } from "../../../prisma.service.js";
import { type ModelName } from "../types/model-name.type.js";
import { GetContextDto } from "../dto/request/get-context.dto.js";
import type { Relations } from "../types/relation-name.type.js";
import type { IContext } from "../intrfaces/context.interface.js";
type ModelAccessor = {
  first(filter: { id: number }): Promise<unknown | null>;
  include(object: string): ModelAccessor;
};
@ValidatorConstraint({ async: true })
@Injectable()
export class entityExistsConstraint implements ValidatorConstraintInterface {
  constructor(private readonly prisma: PrismaService) {}
  async validate(id: number, validationArguments?: ValidationArguments) {
    if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) {
      return false;
    }
    const [entityClass, includes] = validationArguments?.constraints as [
      ModelName,
      ModelName[],
    ];
    const orm = this.prisma.orm[entityClass] as unknown as ModelAccessor;
    let query = orm;
    for (const relation of includes ?? []) {
      query = query.include(relation);
    }
    const entity = await query.first({
      id,
    });
    // add in a callback to generate find args, allowing each decorator to technically change the query, allowing for scope calls and potentially permission checks in the future
    //Also, we'll need to handle the whole context business
    if (entity) {
      if (validationArguments?.object instanceof GetContextDto) {
        const dto = validationArguments?.object as IContext<Object>;
        const key = entityClass.charAt(0).toLowerCase() + entityClass.slice(1);
        dto.context = Object.assign({}, dto.context, { [key]: entity });
      }
      return true;
    } else {
      return false;
    }
  }

  defaultMessage(validationArguments?: ValidationArguments): string {
    return `one or more of the Entities (${validationArguments?.value}) does not exist`;
  }
}

export function EntityExists<T extends ModelName>(
  entityClass: T,
  options?: ValidationOptions,
  includes?: Relations<T>[],
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: options,
      constraints: [entityClass, includes],
      validator: entityExistsConstraint,
    });
  };
}
