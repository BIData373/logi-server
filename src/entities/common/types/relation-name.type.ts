import type { ModelName, Models } from "./models.type";

export type Relations<T extends ModelName> = keyof Models[T]["relations"];
