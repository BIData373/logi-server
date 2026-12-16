import type { Contract } from "../../../prisma/contract";

export type ModelName = keyof Models;
export type Models = Contract["domain"]["namespaces"]["public"]["models"];
export type softDeleteModels = KeysMatching<
  Models,
  { fields: { deletedAt: {} } }
>;
type KeysMatching<T, V> = keyof {
  [K in keyof T as T[K] extends V ? K : never]: T[K];
};

// ב-models.type.ts
export type ModelsWithId = KeysMatching<Models, { fields: { id: {} } }>;
