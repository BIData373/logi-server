import type { CartItemDto } from "../dto/response/cart-item.dto";

export interface ICartItemsContext {
  cartItems: CartItemDto[];
}
