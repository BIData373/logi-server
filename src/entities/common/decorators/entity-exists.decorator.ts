import { Injectable, NotFoundException } from "@nestjs/common";
import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from "class-validator";
import { PrismaService } from "../../../prisma.service.js";
import { type ModelName, type ModelsWithId } from "../types/models.type.js";
import { GetContextDto } from "../dto/request/get-context.dto.js";
import type { Relations } from "../types/relation-name.type.js";
import type { IContext } from "../intrfaces/context.interface.js";
import type { WhereCallbackResult } from "@prisma/orm-postgres/orm-client";
import { array } from "node:stream/iter";
import type { ModelAccessor as accessor } from "@prisma/orm-postgres/orm-client";
import type { Contract } from "../../../prisma/contract.js";
import lodash from "lodash";

type ModelAccessor = {
  first(filter: { id: number }): Promise<unknown | null>;
  include(object: string): ModelAccessor;
  where(
    fn: (p: accessor<Contract, ModelsWithId, never>) => WhereCallbackResult,
  ): ModelAccessor;
  all(): Promise<[{ id: number }] | null>;
};

@ValidatorConstraint({ async: true })
@Injectable()
export class entityExistsConstraint implements ValidatorConstraintInterface {
  constructor(private readonly prisma: PrismaService) {}
  async validate(
    value: number | number[],
    validationArguments?: ValidationArguments,
  ) {
    let arr: number[];
    // if (!Number.isInteger(arr)) {
    //   return false;
    // }
    if (Array.isArray(value)) arr = value;
    else arr = [value];
    const [entityClass, includes] = validationArguments?.constraints as [
      ModelName,
      ModelName[],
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
      if (notExists.length > 0)
        throw new NotFoundException(`entities not exists ${notExists} `);
      if (validationArguments?.object instanceof GetContextDto) {
        let object;
        let str = "";
        if (entities.length > 1) {
          str = "s";
          object = entities;
        } else object = entities[0];
        const dto = validationArguments?.object as IContext<object>;
        const key =
          entityClass.charAt(0).toLowerCase() + entityClass.slice(1) + str;
        let list;
        dto.context = Object.assign({}, dto.context, {
          [key]: object,
        });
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
