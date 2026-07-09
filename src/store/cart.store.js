const listeners = new Set()
let cartItems = []

function notify() {
  listeners.forEach((listener) => listener(cartItems))
}

export const cartStore = {
  getSnapshot: () => cartItems,
  subscribe: (listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  addItem: (product) => {
    const existing = cartItems.find((item) => item.product.id === product.id)
    cartItems = existing
      ? cartItems.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      : [...cartItems, { product, quantity: 1 }]
    notify()
  },
  updateQuantity: (productId, quantity) => {
    cartItems = cartItems
      .map((item) => (item.product.id === productId ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0)
    notify()
  },
  clear: () => {
    cartItems = []
    notify()
  },
}
