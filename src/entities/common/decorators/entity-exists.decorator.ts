import { Injectable } from "@nestjs/common";
import type {
  ModelAccessor as accessor,
  WhereCallbackResult,
} from "@prisma/orm-postgres/orm-client";
import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from "class-validator";
import lodash from "lodash";
import { PrismaService } from "../../../prisma.service.js";
import type { Contract } from "../../../prisma/contract.js";
import { GetContextDto } from "../dto/request/get-context.dto.js";
import type { IContext } from "../intrfaces/context.interface.js";
import { type ModelName, type ModelsWithId } from "../types/models.type.js";
import type { Relations } from "../types/relation-name.type.js";

type ModelAccessor = {
  include(object: string): ModelAccessor;
  where(
    fn: (p: accessor<Contract, ModelsWithId, never>) => WhereCallbackResult,
  ): ModelAccessor;
  all(): Promise<{ id: number }[] | null>;
};

@ValidatorConstraint({ async: true })
@Injectable()
export class EntityExistsConstraint implements ValidatorConstraintInterface {
  private readonly missingValues = new WeakMap<object, string>();
  constructor(private readonly prisma: PrismaService) {}
  async validate(
    value: number | number[],
    validationArguments?: ValidationArguments,
  ) {
    const arr = Array.isArray(value) ? value : [value];
    if (validationArguments?.object) {
      if (!arr.every(Number.isInteger)) {
        this.missingValues.set(
          validationArguments.object,
          "there is non int values here" + arr.toString(),
        );
        return false;
      }
      const [entityClass, includes, contextKey] =
        validationArguments?.constraints as [
          ModelName,
          Relations<ModelName>[],
          contextKey?: string,
        ];
      const orm = this.prisma.orm[entityClass] as unknown as ModelAccessor;
      let query = orm;

      for (const relation of includes ?? []) {
        query = query.include(relation);
      }

      const entities = await query.where((p) => p.id.in(arr)).all();
      // add in a callback to generate find args, allowing each decorator to technically change the query, allowing for scope calls and potentially permission checks in the future
      //Also, we'll need to handle the whole context business
      if (Array.isArray(entities)) {
        const notExists = lodash.difference(
          arr,
          entities.map((item) => item.id),
        );

        if (notExists.length > 0) {
          this.missingValues.set(
            validationArguments?.object,
            "entities not exists " + notExists.toString(),
          );
          return false;
        }
        if (validationArguments?.object instanceof GetContextDto) {
          const isArray = entities.length > 1;
          const object = isArray ? entities : entities[0];
          const str = isArray ? "s" : "";
          const dto = validationArguments?.object as IContext<object>;
          const key =
            contextKey ??
            entityClass.charAt(0).toLowerCase() + entityClass.slice(1) + str;
          dto.context = Object.assign({}, dto.context, {
            [key]: object,
          });
        }
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  defaultMessage(validationArguments?: ValidationArguments): string {
    const object = validationArguments?.object;
    const missing = object ? this.missingValues.get(object) : undefined;

    if (!missing?.length) {
      return `${validationArguments?.property ?? "Entity"} does not exist`;
    }

    return missing;
  }
}

export function EntityExists<T extends ModelName>(
  entityClass: T,
  includes?: Relations<T>[],
  contextKey?: string,
  options?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: options,
      constraints: [entityClass, includes, contextKey],
      validator: EntityExistsConstraint,
    });
  };
}
