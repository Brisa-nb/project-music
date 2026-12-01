

import { describe, it, expect } from 'vitest'
import { useHelpChat } from './useHelpChat'

describe('useHelpChat', () => {

  it('debe mostrar el mensaje inicial de bienvenida', () => {
    const { mensajes } = useHelpChat()

    expect(mensajes.value).toHaveLength(1)
    expect(mensajes.value[0]?.texto).toBe(
      'Hola, bienvenido a BRISA.FM. ¿En qué puedo ayudarte?'
    )
    expect(mensajes.value[0]?.mio).toBe(false)
  })

  it('debe mostrar las cinco preguntas frecuentes', () => {
    const { preguntas } = useHelpChat()

    expect(preguntas).toHaveLength(5)
    expect(preguntas[0]?.pregunta).toBe('¿Qué es BRISA.FM?')
  })

  it('debe agregar la pregunta seleccionada al chat', async () => {
    const { preguntas, mensajes, seleccionarPregunta } = useHelpChat()

    const pregunta = preguntas[0]!
    await seleccionarPregunta(pregunta)

    expect(mensajes.value).toHaveLength(3)
    expect(mensajes.value[1]?.texto).toBe('¿Qué es BRISA.FM?')
    expect(mensajes.value[1]?.mio).toBe(true)
  })

  it('debe mostrar la respuesta correspondiente a la pregunta', async () => {
    const { preguntas, mensajes, seleccionarPregunta } = useHelpChat()

    const pregunta = preguntas[4]!
    await seleccionarPregunta(pregunta)

    expect(mensajes.value[2]?.texto).toBe(
      'En la sección Eventos encontrarás información sobre conciertos y novedades musicales.'
    )
    expect(mensajes.value[2]?.mio).toBe(false)
  })

})
