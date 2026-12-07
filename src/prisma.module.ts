import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service.js";
import { entityExistsConstraint } from "./entities/common/decorators/entity-exists.decorator.js";

@Global()
@Module({
  providers: [PrismaService, entityExistsConstraint],
  exports: [PrismaService, entityExistsConstraint],
})
export class PrismaModule {}
