
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModalComponent from './ModalComponent.vue'

describe('ModalComponent - Snapshot', () => {

  it('debe conservar la estructura del modal abierto', () => {
    const wrapper = mount(ModalComponent, {
      props: {
        visible: true
      },
      slots: {
        default: 'Contenido de prueba'
      },
      global: {
        stubs: {
          Teleport: true
        }
      }
    })

    expect(wrapper.html()).toMatchSnapshot()
  })

})
