
<script setup>
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { useAttendance } from '../composables/useAttendance'

defineProps({
  events: {
    type: Array,
    required: true
  }
})

const router = useRouter()

const { usuarioActual, estaAutenticado } = useAuth()

const {
  registrarAsistencia,
  cancelarAsistencia,
  tieneAsistencia
} = useAttendance()

// Confirmar o cancelar asistencia
const alternarAsistencia = (eventId) => {
  const correo = usuarioActual.value?.correo

  if (!correo) {
    router.push('/login')
    return
  }

  if (tieneAsistencia(eventId, correo)) {
    cancelarAsistencia(eventId, correo)
  } else {
    registrarAsistencia(eventId, correo)
  }
}

// Ir al inicio de sesión
const iniciarSesion = () => {
  router.push('/login')
}
</script>

<template>
  <div class="events-grid">

    <article
      v-for="(event, index) in events"
      :key="event.id"
      class="event-card"
    >

      <div class="event-date">
        <span>{{ event.date }}</span>
        <small>{{ event.month }}</small>
      </div>

      <div class="event-info">
        <p>{{ event.type }}</p>

        <h3>{{ event.title }}</h3>

        <span>{{ event.description }}</span>
      </div>

      <div class="event-footer">

        <button
          v-if="estaAutenticado"
          class="attendance-button"
          :class="{
            registered: tieneAsistencia(
              event.id,
              usuarioActual?.correo
            )
          }"
          @click="alternarAsistencia(event.id)"
        >
          {{
            tieneAsistencia(event.id, usuarioActual?.correo)
              ? '✓ Cancelar asistencia'
              : '♡ Confirmar asistencia'
          }}
        </button>

        <button
          v-else
          class="attendance-button"
          @click="iniciarSesion"
        >
          Inicia sesión para asistir
        </button>

      </div>

      <span class="event-number">
        {{ String(index + 1).padStart(2, '0') }}
      </span>

    </article>

  </div>
</template>

<style scoped>
.events-grid {
  max-width: 1250px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.event-card {
  position: relative;
  min-height: 250px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  border: 1px solid #f0dce5;
  border-radius: 22px;
  background: #fff;
  transition: 0.3s;
}

.event-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(130, 76, 100, 0.1);
}

.event-date {
  display: flex;
  align-items: center;
  gap: 10px;
}

.event-date span {
  font-family: Georgia, serif;
  font-size: 42px;
}

.event-date small {
  font-size: 9px;
  letter-spacing: 2px;
}

.event-info p {
  font-size: 9px;
  letter-spacing: 3px;
  color: #c47d9d;
}

.event-info h3 {
  margin: 8px 0;
  font-family: Georgia, serif;
  font-size: 28px;
  font-weight: normal;
}

.event-info > span {
  font-size: 13px;
  color: #8d7882;
}

.event-number {
  position: absolute;
  top: 25px;
  right: 25px;
  font-size: 10px;
  color: #c8a9b7;
}

.event-footer {
  display: flex;
  justify-content: flex-start;
}

.attendance-button {
  padding: 11px 17px;
  border: 1px solid #a64066;
  border-radius: 22px;
  background: #fff0f5;
  color: #a64066;
  font-size: 11px;
  cursor: pointer;
  transition: 0.25s;
}

.attendance-button:hover {
  background: #a64066;
  color: white;
}

.attendance-button.registered {
  background: #a64066;
  color: white;
}

@media (max-width: 900px) {
  .events-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .events-grid {
    grid-template-columns: 1fr;
  }
}
</style>
