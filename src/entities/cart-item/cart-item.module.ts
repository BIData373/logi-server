import { Module } from "@nestjs/common";
import { CartItemController } from "./cart-item.controller.js";
import { CartItemService } from "./cart-item.service.js";

@Module({
  providers: [CartItemService],
  controllers: [CartItemController],
})
export class CartItemModule {}
