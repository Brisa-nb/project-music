
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModalComponent from './ModalComponent.vue'

describe('ModalComponent', () => {

  it('no debe mostrarse cuando está cerrado', () => {
    const wrapper = mount(ModalComponent, {
      props: {
        visible: false
      },
      global: {
        stubs: {
          Teleport: true
        }
      }
    })

    expect(wrapper.find('.modal-overlay').exists()).toBe(false)
  })

  it('debe mostrarse cuando está abierto', () => {
    const wrapper = mount(ModalComponent, {
      props: {
        visible: true
      },
      global: {
        stubs: {
          Teleport: true
        }
      },
      slots: {
        default: 'Contenido de prueba'
      }
    })

    expect(wrapper.find('.modal-overlay').exists()).toBe(true)
    expect(wrapper.text()).toContain('Contenido de prueba')
  })

  it('debe emitir cerrar al presionar el botón', async () => {
    const wrapper = mount(ModalComponent, {
      props: {
        visible: true
      },
      global: {
        stubs: {
          Teleport: true
        }
      }
    })

    await wrapper.find('.modal-close').trigger('click')

    expect(wrapper.emitted('cerrar')).toHaveLength(1)
  })

})
