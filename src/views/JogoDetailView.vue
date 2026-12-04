<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import JogoFicha from '@/components/jogos/JogoFicha.vue'
import NotFoundView from '@/views/NotFoundView.vue'

import { useJogos } from '@/composables/useJogos'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const {
  obterJogo,
  vizinhos
} = useJogos()

const jogo = computed(() =>
  obterJogo(props.id)
)

const navegacao = computed(() =>
  vizinhos(props.id)
)
</script>

<template>

  <div
    v-if="jogo"
    class="game-page"
  >

    <nav
      class="breadcrumb"
      aria-label="Caminho da página"
    >

      <RouterLink :to="{ name: 'home' }">
        Início
      </RouterLink>

      <span>/</span>

      <RouterLink
        :to="{ name: 'home', hash: '#catalogo' }"
      >
        Jogos
      </RouterLink>

      <span>/</span>

      <span>{{ jogo.name }}</span>

    </nav>

    <JogoFicha
      :key="jogo.id"
      :jogo="jogo"
    />

    <nav
      class="page-nav"
      aria-label="Navegação entre jogos"
    >

      <RouterLink
        v-if="navegacao.anterior"
        :to="{
          name: 'jogo',
          params: {
            id: navegacao.anterior.id
          }
        }"
      >
        <small>← Jogo anterior</small>

        {{ navegacao.anterior.name }}
      </RouterLink>

      <RouterLink
        :to="{ name: 'home', hash: '#catalogo' }"
      >
        <small>Catálogo</small>

        Todos os jogos
      </RouterLink>

      <RouterLink
        v-if="navegacao.proximo"
        :to="{
          name: 'jogo',
          params: {
            id: navegacao.proximo.id
          }
        }"
      >
        <small>Próximo jogo →</small>

        {{ navegacao.proximo.name }}
      </RouterLink>

    </nav>

  </div>

  <NotFoundView v-else />

</template>