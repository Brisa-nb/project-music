
import { describe, it, expect, beforeEach } from 'vitest'
import { useCart } from './useCart'

describe('useCart', () => {
  const producto = {
    product: {
      id: 1,
      name: 'Playera Kali Uchis',
      price: 500
    },
    variant: {
      id: 1,
      name: 'Negro'
    }
  }

  beforeEach(() => {
    const { cart, removeFromCart } = useCart()

    cart.value = []
  })

  it('debe agregar un producto al carrito', () => {
    const { cart, addToCart } = useCart()

    addToCart(producto)

    expect(cart.value).toHaveLength(1)
    expect(cart.value[0].quantity).toBe(1)
  })

  it('debe aumentar la cantidad si se agrega el mismo producto y variante', () => {
    const { cart, addToCart } = useCart()

    addToCart(producto)
    addToCart(producto)

    expect(cart.value).toHaveLength(1)
    expect(cart.value[0].quantity).toBe(2)
  })

  it('debe eliminar un producto del carrito', () => {
    const { cart, addToCart, removeFromCart } = useCart()

    addToCart(producto)
    removeFromCart(1, 1)

    expect(cart.value).toHaveLength(0)
  })

  it('debe actualizar la cantidad de un producto', () => {
    const { cart, addToCart, updateQuantity } = useCart()

    addToCart(producto)
    updateQuantity(1, 1, 3)

    expect(cart.value[0].quantity).toBe(3)
  })

  it('debe calcular correctamente el total de artículos y el precio', () => {
    const { addToCart, totalItems, totalPrice } = useCart()

    addToCart(producto)
    addToCart(producto)

    expect(totalItems.value).toBe(2)
    expect(totalPrice.value).toBe(1000)
  })

  it('debe eliminar un producto cuando su cantidad llega a cero', () => {
    const { cart, addToCart, updateQuantity } = useCart()

    addToCart(producto)
    updateQuantity(1, 1, 0)

    expect(cart.value).toHaveLength(0)
  })
})
