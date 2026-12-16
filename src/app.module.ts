import {
  Module,
  type MiddlewareConsumer,
  type NestModule,
} from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { CartItemModule } from "./entities/cart-item/cart-item.module.js";
import { CategoriesModule } from "./entities/categories/categories.module.js";
import { entityExistsConstraint } from "./entities/common/decorators/entity-exists.decorator.js";
import { AuthMiddleware } from "./entities/common/middleware/auth.middleware.js";
import { ImageModule } from "./entities/images/image.module.js";
import { OrderItemModule } from "./entities/order-item/order-item.module.js";
import { OrderModule } from "./entities/order/order.module.js";
import { ProductModule } from "./entities/products/product.module.js";
import { SpacesModule } from "./entities/spaces/spaces.module.js";
import { UserModule } from "./entities/user/user.module.js";
import { VariantModule } from "./entities/variant/variant.module.js";
import { PrismaModule } from "./prisma.module.js";
import { isInSpaceConstraint } from "./entities/common/decorators/is-in-space.js";
import { InventoryModule } from "./entities/inventories/inventory.module.js";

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
  ],
  controllers: [AppController],
  providers: [entityExistsConstraint, isInSpaceConstraint],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes("*");
  }
}
