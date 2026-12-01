
import { ref } from 'vue'

function cargarAsistencias() {
  try {
    return JSON.parse(
      localStorage.getItem('brisa_asistencias')
    ) || []
  } catch {
    return []
  }
}

const asistencias = ref(cargarAsistencias())

function guardarAsistencias() {
  localStorage.setItem(
    'brisa_asistencias',
    JSON.stringify(asistencias.value)
  )
}

export function useAttendance() {

  const registrarAsistencia = (eventId, correo) => {
    const yaRegistrado = asistencias.value.some(
      asistencia =>
        asistencia.eventId === eventId &&
        asistencia.correo === correo
    )

    if (yaRegistrado) {
      return false
    }

    asistencias.value.push({
      eventId,
      correo,
      fechaRegistro: new Date().toISOString()
    })

    guardarAsistencias()
    return true
  }

  const cancelarAsistencia = (eventId, correo) => {
    asistencias.value = asistencias.value.filter(
      asistencia =>
        !(
          asistencia.eventId === eventId &&
          asistencia.correo === correo
        )
    )

    guardarAsistencias()
  }

  const obtenerAsistencias = (correo) => {
    return asistencias.value.filter(
      asistencia => asistencia.correo === correo
    )
  }

  const tieneAsistencia = (eventId, correo) => {
    return asistencias.value.some(
      asistencia =>
        asistencia.eventId === eventId &&
        asistencia.correo === correo
    )
  }

  return {
    asistencias,
    registrarAsistencia,
    cancelarAsistencia,
    obtenerAsistencias,
    tieneAsistencia
  }
}
