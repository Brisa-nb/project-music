
import { ref, computed } from 'vue'

const CORREO_ADMIN = 'admin@brisafm.com'

// Recuperar usuarios guardados
function cargarUsuarios() {
  try {
    return JSON.parse(localStorage.getItem('brisa_usuarios')) || []
  } catch {
    return []
  }
}

// Recuperar sesión activa
function cargarSesion() {
  try {
    return JSON.parse(localStorage.getItem('brisa_usuario_actual')) || null
  } catch {
    return null
  }
}

const usuarios = ref(cargarUsuarios())
const usuarioActual = ref(cargarSesion())

function obtenerRol(correo) {
  return correo === CORREO_ADMIN ? 'admin' : 'usuario'
}

export function useAuth() {
  const estaAutenticado = computed(() => !!usuarioActual.value)

  const esAdmin = computed(
    () => usuarioActual.value?.rol === 'admin'
  )

  const registrar = (
    nombre,
    correo,
    telefono,
    fechaNacimiento,
    password
  ) => {
    const correoNormalizado = correo.trim().toLowerCase()

    const existe = usuarios.value.some(
      usuario => usuario.correo === correoNormalizado
    )

    if (existe) {
      return {
        exito: false,
        mensaje: 'Este correo ya está registrado.'
      }
    }

    if (!nombre.trim() || !telefono.trim() || !fechaNacimiento) {
      return {
        exito: false,
        mensaje: 'Completa todos los campos.'
      }
    }

    if (password.length < 6) {
      return {
        exito: false,
        mensaje: 'La contraseña debe tener al menos 6 caracteres.'
      }
    }

    const nuevoUsuario = {
      nombre: nombre.trim(),
      correo: correoNormalizado,
      telefono: telefono.trim(),
      fechaNacimiento,
      password,
      rol: obtenerRol(correoNormalizado)
    }

    usuarios.value.push(nuevoUsuario)

    localStorage.setItem(
      'brisa_usuarios',
      JSON.stringify(usuarios.value)
    )

    usuarioActual.value = {
      nombre: nuevoUsuario.nombre,
      correo: nuevoUsuario.correo,
      rol: nuevoUsuario.rol
    }

    localStorage.setItem(
      'brisa_usuario_actual',
      JSON.stringify(usuarioActual.value)
    )

    return {
      exito: true,
      mensaje: '¡Cuenta creada correctamente!'
    }
  }

  const iniciarSesion = (correo, password) => {
    const correoNormalizado = correo.trim().toLowerCase()

    const usuario = usuarios.value.find(
      usuario =>
        usuario.correo === correoNormalizado &&
        usuario.password === password
    )

    if (!usuario) {
      return {
        exito: false,
        mensaje: 'Correo o contraseña incorrectos.'
      }
    }

    const rol = obtenerRol(usuario.correo)

    usuarioActual.value = {
      nombre: usuario.nombre,
      correo: usuario.correo,
      rol
    }

    localStorage.setItem(
      'brisa_usuario_actual',
      JSON.stringify(usuarioActual.value)
    )

    return {
      exito: true,
      mensaje: '¡Bienvenida de nuevo!'
    }
  }

  const cerrarSesion = () => {
    usuarioActual.value = null
    localStorage.removeItem('brisa_usuario_actual')
  }

  return {
    usuarioActual,
    estaAutenticado,
    esAdmin,
    registrar,
    iniciarSesion,
    cerrarSesion
  }
}
