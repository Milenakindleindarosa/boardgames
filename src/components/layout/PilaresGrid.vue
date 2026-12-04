<script setup>
defineProps({
  pilares: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="pillars">

    <article
      v-for="(pilar, index) in pilares"
      :key="pilar.titulo"
      class="pillar-card"
    >
      <span class="pillar-number">
        {{ String(index + 1).padStart(2, '0') }}
      </span>

      <div>
        <h3>{{ pilar.titulo }}</h3>

        <p>{{ pilar.descricao }}</p>
      </div>

    </article>

  </div>
</template>