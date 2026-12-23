import {
  Module,
  type MiddlewareConsumer,
  type NestModule,
} from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { CartItemModule } from "./entities/cart-item/cart-item.module.js";
import { CategoriesModule } from "./entities/categories/categories.module.js";
import { EntityExistsConstraint } from "./entities/common/decorators/entity-exists.decorator.js";
import { IsInSpaceConstraint } from "./entities/common/decorators/is-user-in-space.decorator.js";
import { AuthMiddleware } from "./entities/common/middleware/auth.middleware.js";
import { ImageModule } from "./entities/images/image.module.js";
import { InventoryModule } from "./entities/inventories/inventory.module.js";
import { OrderItemModule } from "./entities/order-item/order-item.module.js";
import { OrderModule } from "./entities/order/order.module.js";
import { ProductModule } from "./entities/products/product.module.js";
import { SpacesModule } from "./entities/spaces/spaces.module.js";
import { UserModule } from "./entities/user/user.module.js";
import { VariantModule } from "./entities/variant/variant.module.js";
import { PrismaModule } from "./prisma.module.js";
import { PermissionModule } from "./entities/permissions/permission.module.js";

@Module({
  imports: [
    PrismaModule,
    CategoriesModule,
    UserModule,
    ProductModule,
    ImageModule,
    VariantModule,
    OrderModule,
    OrderItemModule,
    CartItemModule,
    SpacesModule,
    InventoryModule,
    PermissionModule,
  ],
  controllers: [AppController],
  providers: [EntityExistsConstraint, IsInSpaceConstraint],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes("*");
  }
}
