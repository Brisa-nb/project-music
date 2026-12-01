
import { ref, computed } from 'vue'

const compras = ref([])

function cargarCompras() {
  try {
    return JSON.parse(localStorage.getItem('brisa_compras')) || []
  } catch {
    return []
  }
}

compras.value = cargarCompras()

export function usePurchases() {
  function registrarCompra(usuario, carrito, total) {
    if (!usuario || !carrito.length) {
      return false
    }

    const nuevaCompra = {
      id: Date.now(),
      correo: usuario.correo,
      fecha: new Date().toISOString(),
      productos: carrito.map(item => ({
        nombre: item.product.name,
        artista: item.product.artistName,
        variante: item.variant.name,
        imagen: item.variant.image,
        precio: item.product.price,
        cantidad: item.quantity
      })),
      total
    }

    compras.value.push(nuevaCompra)

    localStorage.setItem(
      'brisa_compras',
      JSON.stringify(compras.value)
    )

    return true
  }

  const obtenerCompras = (correo) => {
    return computed(() =>
      compras.value.filter(
        compra => compra.correo === correo
      )
    )
  }

  return {
    compras,
    registrarCompra,
    obtenerCompras
  }
}
