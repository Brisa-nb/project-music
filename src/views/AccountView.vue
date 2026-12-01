
<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { usePurchases } from '../composables/usePurchases'

const router = useRouter()

const { usuarioActual, cerrarSesion } = useAuth()
const { obtenerCompras } = usePurchases()

const historial = obtenerCompras(
  usuarioActual.value?.correo
)

function salir() {
  cerrarSesion()
  router.push('/')
}

function formatoPrecio(precio) {
  return precio.toLocaleString('es-MX', {
    style: 'currency',
    currency: 'MXN'
  })
}

function formatoFecha(fecha) {
  return new Date(fecha).toLocaleString('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })
}
</script>

<template>
  <main class="cuenta-page">
    <section class="cuenta-card">
      <p class="etiqueta">BRISA.FM · MI ESPACIO</p>

      <h1>Hola, <span>{{ usuarioActual?.nombre }}</span> ♡</h1>

      <p class="descripcion">
        Qué gusto tenerte de vuelta en tu edición musical.
      </p>

      <div class="datos">
        <p><strong>Nombre:</strong> {{ usuarioActual?.nombre }}</p>
        <p><strong>Correo:</strong> {{ usuarioActual?.correo }}</p>
      </div>

      <button @click="salir">Cerrar sesión</button>
    </section>

    <section class="historial-card">
      <p class="etiqueta">BRISA.FM · YOUR HISTORY</p>
      <h2>Mis compras ♡</h2>

      <div v-if="historial.length">
        <article
          v-for="compra in historial"
          :key="compra.id"
          class="compra"
        >
          <div class="compra-header">
            <div>
              <h3>Pedido #{{ compra.id }}</h3>
              <span>{{ formatoFecha(compra.fecha) }}</span>
            </div>

            <strong>{{ formatoPrecio(compra.total) }}</strong>
          </div>

          <div
            v-for="(producto, index) in compra.productos"
            :key="index"
            class="producto-comprado"
          >
            <img
              :src="producto.imagen"
              :alt="producto.nombre"
            />

            <div>
              <h4>{{ producto.nombre }}</h4>
              <p>{{ producto.artista }} · {{ producto.variante }}</p>
              <p>Cantidad: {{ producto.cantidad }}</p>
            </div>

            <span>
              {{ formatoPrecio(producto.precio * producto.cantidad) }}
            </span>
          </div>
        </article>
      </div>

      <div v-else class="sin-compras">
        <span>♡</span>
        <h3>Aún no tienes compras</h3>
        <p>Cuando realices tu primera compra aparecerá aquí.</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.cuenta-page {
  min-height: 75vh;
  padding: 60px 8%;
  color: #4b3545;
}

.cuenta-card,
.historial-card {
  max-width: 850px;
  margin: 0 auto 30px;
  padding: 35px;
  border: 1px solid #efd8e3;
  border-radius: 20px;
  background: #fff9fb;
  box-shadow: 0 10px 30px rgba(80, 40, 55, 0.06);
}

.etiqueta {
  color: #b47c9d;
  font-size: 10px;
  letter-spacing: 2px;
}

.cuenta-card h1,
.historial-card h2 {
  font-family: Georgia, serif;
  font-weight: normal;
}

.cuenta-card h1 {
  font-size: 32px;
}

.cuenta-card h1 span {
  color: #a64066;
}

.descripcion {
  color: #8d7885;
}

.datos {
  margin: 25px 0;
  padding: 15px;
  border-radius: 12px;
  background: #fff0f5;
}

.cuenta-card button {
  padding: 12px 24px;
  border: none;
  border-radius: 22px;
  background: #a64066;
  color: white;
  cursor: pointer;
}

.historial-card h2 {
  font-size: 28px;
}

.compra {
  margin-top: 22px;
  padding: 20px;
  border: 1px solid #efd8e3;
  border-radius: 15px;
}

.compra-header {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  align-items: center;
  padding-bottom: 15px;
  border-bottom: 1px solid #efd8e3;
}

.compra-header h3 {
  margin: 0 0 5px;
}

.compra-header span {
  color: #927d89;
  font-size: 12px;
}

.compra-header strong {
  color: #a64066;
}

.producto-comprado {
  display: flex;
  align-items: center;
  gap: 15px;
  padding-top: 15px;
}

.producto-comprado img {
  width: 65px;
  height: 75px;
  object-fit: cover;
  border-radius: 9px;
}

.producto-comprado div {
  flex: 1;
}

.producto-comprado h4 {
  margin: 0 0 5px;
}

.producto-comprado p {
  margin: 3px 0;
  color: #927d89;
  font-size: 12px;
}

.producto-comprado > span {
  font-size: 13px;
  font-weight: bold;
}

.sin-compras {
  padding: 40px 10px;
  text-align: center;
}

.sin-compras > span {
  color: #bd8eaa;
  font-size: 40px;
}

.sin-compras p {
  color: #927d89;
}

@media (max-width: 600px) {
  .cuenta-page {
    padding: 30px 15px;
  }

  .cuenta-card,
  .historial-card {
    padding: 22px 17px;
  }

  .producto-comprado {
    flex-wrap: wrap;
  }
}
</style>
