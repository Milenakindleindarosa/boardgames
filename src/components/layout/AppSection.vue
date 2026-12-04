<script setup>
defineProps({
  id: {
    type: String,
    required: true
  },

  title: {
    type: String,
    required: true
  }
})
</script>

<template>
  <section
    :id="id"
    class="content-section"
  >
    <h2>{{ title }}</h2>

    <slot />
  </section>
</template>