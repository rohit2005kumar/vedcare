import { useSyncExternalStore } from 'react'
import { cartStore } from '../store/cart.store'

export function useCart() {
  const items = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot)
  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce(
    (total, item) => total + Number(item.product.price) * item.quantity,
    0,
  )

  return {
    items,
    count,
    subtotal,
    addItem: cartStore.addItem,
    updateQuantity: cartStore.updateQuantity,
    clear: cartStore.clear,
  }
}
