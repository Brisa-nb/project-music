
<script setup>
import { ref, computed } from 'vue'
import EventsComponent from '../components/EventsComponent.vue'
import CalendarComponent from '../components/CalendarComponent.vue'
import { events as eventosIniciales } from '../data/events.js'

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

const events = ref(cargarEventos())

// Variables de los filtros
const categoriaSeleccionada = ref('')
const importanciaSeleccionada = ref('')
const fechaInicio = ref('')
const fechaFin = ref('')

// Filtrar eventos
const eventosFiltrados = computed(() => {
  return events.value.filter(evento => {

    const coincideCategoria =
      !categoriaSeleccionada.value ||
      evento.category === categoriaSeleccionada.value

    const coincideImportancia =
      !importanciaSeleccionada.value ||
      evento.importance === importanciaSeleccionada.value

    const coincideFechaInicio =
      !fechaInicio.value ||
      (evento.start && evento.start >= fechaInicio.value)

    const coincideFechaFin =
      !fechaFin.value ||
      (evento.start && evento.start <= fechaFin.value)

    return (
      coincideCategoria &&
      coincideImportancia &&
      coincideFechaInicio &&
      coincideFechaFin
    )
  })
})

// Limpiar todos los filtros
const limpiarFiltros = () => {
  categoriaSeleccionada.value = ''
  importanciaSeleccionada.value = ''
  fechaInicio.value = ''
  fechaFin.value = ''
}
</script>

<template>
  <section id="eventos" class="events-section">

    <!-- Encabezado -->
    <div class="events-header">
      <p>BRISA.FM / AGENDA MUSICAL</p>

      <h2>Próximos eventos<span> ♡</span></h2>

      <p class="events-subtitle">
        Música, experiencias y momentos por descubrir.
      </p>
    </div>

    <!-- Filtros -->
    <div class="event-filters">

      <h3>Encuentra tu próximo evento ♡</h3>

      <div class="filters-grid">

        <label>
          Categoría

          <select v-model="categoriaSeleccionada">
            <option value="">Todas</option>
            <option value="Concierto">Conciertos</option>
            <option value="Lanzamiento musical">Lanzamientos</option>
            <option value="Gaming / Colaboración">
              Gaming / Colaboraciones
            </option>
            <option value="Festival">Festivales</option>
            <option value="Otro">Otros</option>
          </select>
        </label>

        <label>
          Importancia

          <select v-model="importanciaSeleccionada">
            <option value="">Todas</option>
            <option value="alta">Alta</option>
            <option value="media">Media</option>
            <option value="baja">Baja</option>
          </select>
        </label>

        <label>
          Desde

          <input
            type="date"
            v-model="fechaInicio"
          >
        </label>

        <label>
          Hasta

          <input
            type="date"
            v-model="fechaFin"
            :min="fechaInicio || undefined"
          >
        </label>

      </div>

      <div class="filter-actions">
        <button
          class="clear-filters"
          @click="limpiarFiltros"
        >
          Limpiar filtros
        </button>

        <p>
          {{ eventosFiltrados.length }}
          eventos encontrados
        </p>
      </div>

    </div>

    <!-- Tarjetas de eventos -->
    <EventsComponent :events="eventosFiltrados" />

    <!-- Calendario -->
    <div class="calendar-header">

      <p>BRISA.FM / CALENDARIO</p>

      <h2>Agenda musical</h2>

    </div>

    <CalendarComponent :events="events" />

  </section>
</template>

<style scoped>
.events-section {
  padding: 90px 8%;
  background: #fff9fb;
  color: #382b32;
}

.events-header,
.calendar-header {
  max-width: 1250px;
  margin: 0 auto 40px;
}

.events-header > p:first-child,
.calendar-header > p {
  font-size: 10px;
  letter-spacing: 4px;
  font-weight: bold;
}

.events-header h2,
.calendar-header h2 {
  margin: 18px 0;
  font-family: Georgia, serif;
  font-size: clamp(35px, 5vw, 60px);
  font-weight: normal;
}

.events-header h2 span {
  color: #e79bb9;
}

.events-subtitle {
  color: #8d7882;
  font-family: Georgia, serif;
  font-style: italic;
}

/* Filtros */
.event-filters {
  max-width: 1250px;
  margin: 0 auto 35px;
  padding: 25px;
  border: 1px solid #f0dce5;
  border-radius: 18px;
  background: white;
  box-sizing: border-box;
}

.event-filters h3 {
  margin-top: 0;
  font-family: Georgia, serif;
  font-size: 23px;
  font-weight: normal;
}

.filters-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.filters-grid label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  color: #654b55;
}

.filters-grid select,
.filters-grid input {
  width: 100%;
  box-sizing: border-box;
  padding: 11px;
  border: 1px solid #eadce5;
  border-radius: 8px;
  background: #fff9fb;
  color: #382b32;
  font: inherit;
}

.filter-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.clear-filters {
  padding: 10px 18px;
  border: none;
  border-radius: 20px;
  background: #a64066;
  color: white;
  cursor: pointer;
  transition: 0.25s;
}

.clear-filters:hover {
  background: #7f3150;
}

.filter-actions p {
  margin: 0;
  color: #a45b80;
  font-size: 12px;
}

/* Calendario */
.calendar-header {
  margin-top: 75px;
}

@media (max-width: 750px) {
  .filters-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 450px) {
  .filters-grid {
    grid-template-columns: 1fr;
  }

  .filter-actions {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
