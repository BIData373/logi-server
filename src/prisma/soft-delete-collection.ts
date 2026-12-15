import { Collection } from "@prisma/orm-postgres/orm-client";
import type { Contract } from "./contract";
import type {
  ModelName,
  softDeleteModels,
} from "../entities/common/types/models.type";
import contract from "./contract.json" with { type: "json" };

export class softDeleteCollection<
  M extends softDeleteModels,
> extends Collection<Contract, M> {
  filter() {
    return this.where({ deletedAt: null } as never);
  }
}
type SoftDeleteCollection = {
  [M in softDeleteModels]: typeof softDeleteCollection<M>;
};
export const collections = Object.fromEntries(
  Object.entries(contract.domain.namespaces.public.models)
    .filter(([, model]) => "deletedAt" in model.fields)
    .map(([name]) => [name, softDeleteCollection]),
) as SoftDeleteCollection;
