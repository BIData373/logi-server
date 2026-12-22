import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service.js";
import { EntityExistsConstraint } from "./entities/common/decorators/entity-exists.decorator.js";

@Global()
@Module({
  providers: [PrismaService, EntityExistsConstraint],
  exports: [PrismaService, EntityExistsConstraint],
})
export class PrismaModule {}
