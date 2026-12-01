
<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { usePurchases } from '../composables/usePurchases'
import { useAttendance } from '../composables/useAttendance'
import { events as eventosIniciales } from '../data/events.js'

const router = useRouter()

const { usuarioActual, cerrarSesion } = useAuth()
const { obtenerCompras } = usePurchases()

const {
  obtenerAsistencias,
  cancelarAsistencia
} = useAttendance()

const historial = obtenerCompras(
  usuarioActual.value?.correo
)

// Cargar eventos guardados por el administrador
const cargarEventos = () => {
  try {
    const guardados = localStorage.getItem('brisa_eventos')
    return guardados
      ? JSON.parse(guardados)
      : [...eventosIniciales]
  } catch {
    return [...eventosIniciales]
  }
}

const eventos = ref(cargarEventos())

// Obtener eventos a los que asistirá el usuario
const misAsistencias = computed(() => {
  const correo = usuarioActual.value?.correo

  if (!correo) return []

  const registros = obtenerAsistencias(correo)

  return registros.map(registro => ({
    ...registro,
    evento: eventos.value.find(
      evento => evento.id === registro.eventId
    )
  })).filter(registro => registro.evento)
})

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

function cancelarRegistro(eventId) {
  if (!confirm('¿Deseas cancelar tu asistencia a este evento?')) {
    return
  }

  cancelarAsistencia(
    eventId,
    usuarioActual.value?.correo
  )
}
</script>

<template>
  <main class="cuenta-page">

    <!-- Datos de la cuenta -->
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

    <!-- Mis eventos -->
    <section class="asistencias-card">
      <p class="etiqueta">BRISA.FM · MY EVENTS</p>

      <h2>Mis eventos ♡</h2>

      <div v-if="misAsistencias.length">
        <article
          v-for="registro in misAsistencias"
          :key="registro.eventId"
          class="asistencia"
        >
          <div class="asistencia-info">
            <span class="categoria">
              {{ registro.evento.category }}
            </span>

            <h3>{{ registro.evento.title }}</h3>

            <p>{{ registro.evento.artistName }}</p>

            <p>
              <strong>Fecha:</strong>
              {{ registro.evento.date }}
              {{ registro.evento.month }}
            </p>

            <p>
              <strong>Ubicación:</strong>
              {{ registro.evento.location }}
            </p>

            <small>
              Registro realizado:
              {{ formatoFecha(registro.fechaRegistro) }}
            </small>
          </div>

          <button
            class="cancelar-asistencia"
            @click="cancelarRegistro(registro.eventId)"
          >
            Cancelar asistencia
          </button>
        </article>
      </div>

      <div v-else class="sin-eventos">
        <span>♡</span>
        <h3>Aún no tienes eventos registrados</h3>
        <p>
          Cuando confirmes tu asistencia a un evento,
          aparecerá aquí.
        </p>

        <button @click="router.push('/eventos')">
          Explorar eventos
        </button>
      </div>
    </section>

    <!-- Historial de compras -->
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
.historial-card,
.asistencias-card {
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
.historial-card h2,
.asistencias-card h2 {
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

.cuenta-card button,
.sin-eventos button {
  padding: 12px 24px;
  border: none;
  border-radius: 22px;
  background: #a64066;
  color: white;
  cursor: pointer;
}

.historial-card h2,
.asistencias-card h2 {
  font-size: 28px;
}

/* Asistencias */
.asistencia {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #efd8e3;
  border-radius: 15px;
  background: white;
}

.categoria {
  color: #b47c9d;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.asistencia h3 {
  margin: 9px 0;
  font-family: Georgia, serif;
  font-size: 21px;
  font-weight: normal;
}

.asistencia p {
  margin: 6px 0;
  font-size: 13px;
  color: #927d89;
}

.asistencia small {
  display: block;
  margin-top: 12px;
  color: #a58c9a;
  font-size: 11px;
}

.cancelar-asistencia {
  padding: 10px 15px;
  border: 1px solid #a64066;
  border-radius: 20px;
  background: transparent;
  color: #a64066;
  cursor: pointer;
  white-space: nowrap;
}

.cancelar-asistencia:hover {
  background: #a64066;
  color: white;
}

.sin-eventos,
.sin-compras {
  padding: 40px 10px;
  text-align: center;
}

.sin-eventos > span,
.sin-compras > span {
  color: #bd8eaa;
  font-size: 40px;
}

.sin-eventos p,
.sin-compras p {
  color: #927d89;
}

/* Compras */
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

@media (max-width: 600px) {
  .cuenta-page {
    padding: 30px 15px;
  }

  .cuenta-card,
  .historial-card,
  .asistencias-card {
    padding: 22px 17px;
  }

  .producto-comprado {
    flex-wrap: wrap;
  }

  .asistencia {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
