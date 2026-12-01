
import { describe, it, expect, beforeEach } from 'vitest'
import { useAuth } from './useAuth'

describe('useAuth', () => {
  beforeEach(() => {
    const { cerrarSesion } = useAuth()
    cerrarSesion()
  })

  it('debe registrar un usuario correctamente', () => {
    const { registrar, estaAutenticado, usuarioActual } = useAuth()

    const resultado = registrar(
      'Brisa',
      'brisa.prueba1@gmail.com',
      '9991234567',
      '2005-03-10',
      '123456'
    )

    expect(resultado.exito).toBe(true)
    expect(estaAutenticado.value).toBe(true)
    expect(usuarioActual.value.correo).toBe('brisa.prueba1@gmail.com')
  })

  it('no debe permitir registrar un correo duplicado', () => {
    const { registrar } = useAuth()

    registrar(
      'Brisa',
      'brisa.prueba2@gmail.com',
      '9991234567',
      '2005-03-10',
      '123456'
    )

    const resultado = registrar(
      'Otra persona',
      'brisa.prueba2@gmail.com',
      '9997654321',
      '2004-05-15',
      '654321'
    )

    expect(resultado.exito).toBe(false)
    expect(resultado.mensaje).toBe('Este correo ya está registrado.')
  })

  it('debe iniciar sesión con credenciales correctas', () => {
    const { registrar, cerrarSesion, iniciarSesion, estaAutenticado } = useAuth()

    registrar(
      'Brisa',
      'brisa.prueba3@gmail.com',
      '9991234567',
      '2005-03-10',
      '123456'
    )

    cerrarSesion()

    const resultado = iniciarSesion(
      'brisa.prueba3@gmail.com',
      '123456'
    )

    expect(resultado.exito).toBe(true)
    expect(estaAutenticado.value).toBe(true)
  })

  it('debe rechazar credenciales incorrectas', () => {
    const { iniciarSesion, estaAutenticado } = useAuth()

    const resultado = iniciarSesion(
      'brisa.inexistente@gmail.com',
      'incorrecta'
    )

    expect(resultado.exito).toBe(false)
    expect(estaAutenticado.value).toBe(false)
  })

  it('debe cerrar la sesión correctamente', () => {
    const { registrar, cerrarSesion, estaAutenticado } = useAuth()

    registrar(
      'Brisa',
      'brisa.prueba5@gmail.com',
      '9991234567',
      '2005-03-10',
      '123456'
    )

    cerrarSesion()

    expect(estaAutenticado.value).toBe(false)
  })
})
