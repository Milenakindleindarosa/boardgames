<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  jogo: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <RouterLink
    class="game-card"
    :to="{
      name: 'jogo',
      params: {
        id: jogo.id
      }
    }"
  >

    <div class="card-image">

      <img
        :src="jogo.imagem"
        :alt="jogo.name"
        loading="lazy"
      >

      <div class="overlay">
        <p>{{ jogo.descricao }}</p>
      </div>

    </div>

    <div class="card-meta">
      <h3>{{ jogo.name }}</h3>

      <span aria-hidden="true">→</span>
    </div>

    <p class="mobile-summary">
      {{ jogo.descricao }}
    </p>

  </RouterLink>
</template>