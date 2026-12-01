
<script setup>
import { ref } from 'vue'
import { events as eventosIniciales } from '../data/events.js'

const cargarEventos = () => {
  try {
    const guardados = localStorage.getItem('brisa_eventos')
    return guardados ? JSON.parse(guardados) : [...eventosIniciales]
  } catch {
    return [...eventosIniciales]
  }
}

const eventos = ref(cargarEventos())
const editandoId = ref(null)
const mensaje = ref('')

const formulario = ref({
  artistName: '',
  title: '',
  category: 'Concierto',
  type: 'CONCIERTO',
  start: '',
  importance: 'media',
  location: '',
  description: ''
})

const guardarEnStorage = () => {
  localStorage.setItem('brisa_eventos', JSON.stringify(eventos.value))
}

const limpiarFormulario = () => {
  formulario.value = {
    artistName: '',
    title: '',
    category: 'Concierto',
    type: 'CONCIERTO',
    start: '',
    importance: 'media',
    location: '',
    description: ''
  }
  editandoId.value = null
}

const guardarEvento = () => {
  const datos = { ...formulario.value }

  if (!datos.artistName.trim() || !datos.title.trim() ||
      !datos.start || !datos.location.trim() ||
      !datos.description.trim()) {
    mensaje.value = 'Completa todos los campos.'
    return
  }

  const fecha = new Date(`${datos.start}T00:00:00`)

  const evento = {
    ...datos,
    date: String(fecha.getDate()).padStart(2, '0'),
    month: fecha.toLocaleDateString('es-MX', {
      month: 'long',
      year: 'numeric'
    }).toUpperCase()
  }

  if (editandoId.value !== null) {
    const indice = eventos.value.findIndex(
      evento => evento.id === editandoId.value
    )
    if (indice !== -1) {
      eventos.value[indice] = {
        ...eventos.value[indice],
        ...evento
      }
    }
    mensaje.value = 'Evento actualizado correctamente.'
  } else {
    eventos.value.push({
      id: Date.now(),
      artistId: 0,
      ...evento
    })
    mensaje.value = 'Evento creado correctamente.'
  }

  guardarEnStorage()
  limpiarFormulario()
}

const editarEvento = (evento) => {
  editandoId.value = evento.id
  formulario.value = {
    artistName: evento.artistName,
    title: evento.title,
    category: evento.category,
    type: evento.type,
    start: evento.start,
    importance: evento.importance,
    location: evento.location,
    description: evento.description
  }
  mensaje.value = ''
}

const eliminarEvento = (id) => {
  if (!confirm('¿Seguro que deseas eliminar este evento?')) return

  eventos.value = eventos.value.filter(evento => evento.id !== id)
  guardarEnStorage()

  if (editandoId.value === id) limpiarFormulario()

  mensaje.value = 'Evento eliminado.'
}
</script>

<template>
  <main class="admin-page">
    <header class="admin-header">
      <p>BRISA.FM / ADMINISTRACIÓN</p>
      <h1>Gestión de eventos</h1>
      <span>Administra los eventos que aparecen en la plataforma.</span>
    </header>

    <section class="admin-form">
      <h2>{{ editandoId !== null ? 'Editar evento' : 'Crear nuevo evento' }}</h2>

      <form @submit.prevent="guardarEvento">
        <label>
          Artista
          <input v-model="formulario.artistName" type="text" placeholder="Ej. Kali Uchis">
        </label>

        <label>
          Nombre del evento
          <input v-model="formulario.title" type="text" placeholder="Ej. Concierto en Mérida">
        </label>

        <label>
          Categoría
          <select v-model="formulario.category">
            <option>Concierto</option>
            <option>Lanzamiento musical</option>
            <option>Gaming / Colaboración</option>
            <option>Festival</option>
            <option>Otro</option>
          </select>
        </label>

        <label>
          Tipo
          <input v-model="formulario.type" type="text" placeholder="Ej. CONCIERTO">
        </label>

        <label>
          Fecha
          <input v-model="formulario.start" type="date">
        </label>

        <label>
          Importancia
          <select v-model="formulario.importance">
            <option value="alta">Alta</option>
            <option value="media">Media</option>
            <option value="baja">Baja</option>
          </select>
        </label>

        <label>
          Ubicación
          <input v-model="formulario.location" type="text" placeholder="Lugar del evento">
        </label>

        <label class="full-width">
          Descripción
          <textarea v-model="formulario.description" rows="3" placeholder="Describe el evento..."></textarea>
        </label>

        <p v-if="mensaje" class="message">{{ mensaje }}</p>

        <div class="form-actions full-width">
          <button type="submit">
            {{ editandoId !== null ? 'Guardar cambios' : 'Crear evento' }}
          </button>
          <button v-if="editandoId !== null" type="button" class="cancel" @click="limpiarFormulario">
            Cancelar edición
          </button>
        </div>
      </form>
    </section>

    <section class="event-list">
      <h2>Eventos registrados ({{ eventos.length }})</h2>

      <article v-for="evento in eventos" :key="evento.id" class="event-item">
        <div>
          <strong>{{ evento.title }}</strong>
          <p>{{ evento.artistName }} · {{ evento.date }} {{ evento.month }}</p>
          <small>{{ evento.location }} · Importancia: {{ evento.importance }}</small>
        </div>

        <div class="event-actions">
          <button @click="editarEvento(evento)">Editar</button>
          <button class="delete" @click="eliminarEvento(evento.id)">Eliminar</button>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.admin-page {
  max-width: 1050px;
  margin: 0 auto;
  padding: 55px 25px;
  color: #30232c;
}

.admin-header {
  margin-bottom: 35px;
}

.admin-header p {
  color: #a45b80;
  font-size: 12px;
  letter-spacing: 3px;
}

.admin-header h1 {
  margin: 10px 0;
  font-size: clamp(30px, 5vw, 45px);
}

.admin-header span {
  color: #81747c;
}

.admin-form,
.event-list {
  padding: 28px;
  margin-bottom: 30px;
  border: 1px solid #eadce5;
  border-radius: 16px;
  background: #fffafd;
}

.admin-form h2,
.event-list h2 {
  margin: 0 0 22px;
  font-size: 21px;
}

form {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
}

input,
select,
textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e5d5df;
  border-radius: 8px;
  background: white;
  color: #30232c;
  font: inherit;
}

textarea {
  resize: vertical;
}

.full-width {
  grid-column: 1 / -1;
}

.form-actions,
.event-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

button {
  padding: 11px 18px;
  border: 0;
  border-radius: 8px;
  background: #a45b80;
  color: white;
  cursor: pointer;
}

button:hover {
  opacity: 0.85;
}

button.cancel {
  background: #81747c;
}

button.delete {
  background: #a34454;
}

.message {
  grid-column: 1 / -1;
  margin: 0;
  color: #a45b80;
}

.event-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  padding: 18px 0;
  border-top: 1px solid #eadce5;
}

.event-item p {
  margin: 7px 0;
  color: #81747c;
}

.event-item small {
  color: #9b8b94;
}

@media (max-width: 650px) {
  form {
    grid-template-columns: 1fr;
  }

  .full-width {
    grid-column: auto;
  }

  .event-item {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
