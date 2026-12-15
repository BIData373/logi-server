import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";

import "temporal-polyfill/global";

import type { Contract } from "./contract.d.ts";
import contractJson from "./contract.json" with { type: "json" };
import service from "../service.js";
import { collections } from "./soft-delete-collection.js";

if (!process.env.DATABASE_URL) {
  try {
    process.loadEnvFile();
  } catch {}
}

export const contract = contractFromJson<Contract>(contractJson);

function loadComposerDatabase() {
  try {
    return service.load().database.client;
  } catch {
    return undefined;
  }
}

export const db = postgres({
  contract,
  collections,
  ...(process.env.DATABASE_URL ? { url: process.env.DATABASE_URL } : {}),
});
