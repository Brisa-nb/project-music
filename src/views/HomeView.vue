<script setup>
import MainComponent from '../components/MainComponent.vue'

defineProps({
  artists: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <MainComponent :artists="artists" />
  <SurpriseTrack />
</template>