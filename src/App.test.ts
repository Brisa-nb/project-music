
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, ref } from 'vue'
import ModalComponent from './components/ModalComponent.vue'

describe('Integración del modal de sorpresa', () => {

  it('debe abrir el modal al activar la sorpresa', async () => {
    const AppPrueba = defineComponent({
      components: { ModalComponent },
      setup() {
        const sorpresaAbierta = ref(false)
        return { sorpresaAbierta }
      },
      template: `
        <div>
          <button @click="sorpresaAbierta = true">
            Abrir sorpresa
          </button>

          <ModalComponent
            :visible="sorpresaAbierta"
            @cerrar="sorpresaAbierta = false"
          >
            Canción sorpresa
          </ModalComponent>
        </div>
      `
    })

    const wrapper = mount(AppPrueba, {
      global: {
        stubs: {
          Teleport: true
        }
      }
    })

    expect(wrapper.find('.modal-overlay').exists()).toBe(false)

    await wrapper.find('button').trigger('click')

    expect(wrapper.find('.modal-overlay').exists()).toBe(true)
    expect(wrapper.text()).toContain('Canción sorpresa')
  })

  it('debe cerrar el modal al emitir el evento cerrar', async () => {
    const AppPrueba = defineComponent({
      components: { ModalComponent },
      setup() {
        const sorpresaAbierta = ref(true)
        return { sorpresaAbierta }
      },
      template: `
        <ModalComponent
          :visible="sorpresaAbierta"
          @cerrar="sorpresaAbierta = false"
        />
      `
    })

    const wrapper = mount(AppPrueba, {
      global: {
        stubs: {
          Teleport: true
        }
      }
    })

    expect(wrapper.find('.modal-overlay').exists()).toBe(true)

    await wrapper.find('.modal-close').trigger('click')

    expect(wrapper.find('.modal-overlay').exists()).toBe(false)
  })

})
