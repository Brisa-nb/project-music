
<script setup>
defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['cerrar'])
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="modal-overlay"
      @click.self="emit('cerrar')"
    >
      <div
        class="modal-content"
        role="dialog"
        aria-modal="true"
      >
        <button
          class="modal-close"
          @click="emit('cerrar')"
          aria-label="Cerrar ventana"
        >
          ✕
        </button>

        <slot />
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 3000;
  background: rgba(25, 12, 25, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal-content {
  position: relative;
  width: min(1100px, 100%);
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 20px;
  background: #fff8fb;
}

.modal-close {
  position: sticky;
  top: 12px;
  float: right;
  z-index: 10;
  margin: 12px 12px 0 0;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  background: #2b1d24;
  color: white;
  cursor: pointer;
  font-size: 18px;
}
</style>
