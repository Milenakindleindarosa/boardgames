<script setup>
import JogoCard from '@/components/cards/JogoCard.vue'
import { useCarrossel } from '@/composables/useCarrossel'

defineProps({
  jogos: {
    type: Array,
    required: true
  }
})

const {
  trilho,
  inicio,
  fim,
  atualizar,
  mover
} = useCarrossel()
</script>

<template>
  <div class="carousel-wrapper">

    <div class="catalog-tools">

      <span>{{ jogos.length }} jogos disponíveis</span>

      <div class="carousel-controls">

        <button
          type="button"
          aria-label="Jogos anteriores"
          :disabled="inicio"
          @click="mover(-1)"
        >
          ←
        </button>

        <button
          type="button"
          aria-label="Próximos jogos"
          :disabled="fim"
          @click="mover(1)"
        >
          →
        </button>

      </div>

    </div>

    <div
      ref="trilho"
      class="carousel"
      tabindex="0"
      role="region"
      aria-label="Carrossel de jogos"
      @scroll.passive="atualizar"
    >

      <JogoCard
        v-for="jogo in jogos"
        :key="jogo.id"
        :jogo="jogo"
      />

    </div>

  </div>
</template>