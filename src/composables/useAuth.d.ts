import { Ref, ComputedRef } from 'vue'

interface Usuario {
  nombre: string
  correo: string
}

interface Resultado {
  exito: boolean
  mensaje: string
}

export function useAuth(): {
  usuarioActual: Ref<Usuario | null>
  estaAutenticado: ComputedRef<boolean>
  registrar: (
    nombre: string,
    correo: string,
    password: string
  ) => Resultado
  iniciarSesion: (
    correo: string,
    password: string
  ) => Resultado
  cerrarSesion: () => void
}