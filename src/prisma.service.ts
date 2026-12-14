import { Injectable } from "@nestjs/common";
import { db } from "./prisma/db.js";
import type {
  ModelName,
  softDeleteModels,
} from "./entities/common/types/models.type.js";

@Injectable()
export class PrismaService {
  readonly db = db;
  readonly unfilteredOrm = db.orm.public;
  readonly orm = new Proxy(db.orm.public, {
    get(target, prop, receiver) {
      const model = Reflect.get(target, prop, receiver);
      return model && typeof model === "object" && "filter" in model
        ? model.filter()
        : model;
    },
  });
}
