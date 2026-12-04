<script setup>
import { computed } from 'vue'

import { slug } from '@/utils/formatters'
import { usePlayerAid } from '@/composables/usePlayerAid'

const props = defineProps({
  jogo: {
    type: Object,
    required: true
  }
})

const { obterPlayerAid } = usePlayerAid()

const playerAid = computed(() =>
  obterPlayerAid(props.jogo)
)

const secoes = computed(() =>
  Object.entries(props.jogo.data)
    .filter(([titulo, conteudo]) =>
      ![
        'Jogadores',
        'Tempo',
        'Descrição'
      ].includes(titulo) &&
      conteudo.length > 0
    )
)
</script>

<template>
  <article class="player-aid">

    <!-- INFORMAÇÕES DO JOGO -->

    <header class="player-aid-header">

      <div class="game-cover">
        <img
          :src="jogo.imagem"
          :alt="jogo.name"
        >
      </div>

      <div class="game-information">

        <span class="eyebrow">
          Jogos de tabuleiro
        </span>

        <h1>{{ jogo.name }}</h1>

        <div class="game-stats">

          <div class="stat">
            <small>Jogadores</small>

            <strong>
              {{ jogo.data.Jogadores.join(' ') }}
            </strong>
          </div>

          <div class="stat">
            <small>Duração</small>

            <strong>
              {{ jogo.data.Tempo.join(' ') }}
            </strong>
          </div>

        </div>

        <p class="game-description">
          {{ jogo.descricao }}
        </p>

      </div>

    </header>

    <!-- PLAYER AID ILUSTRADO -->

    <section
      v-if="playerAid"
      class="player-aid-preview"
    >

      <div class="preview-heading">

        <div>
          <h2>Player Aid</h2>

          <p>
            Guia ilustrado de regras de {{ jogo.name }}.
          </p>
        </div>

        <a
          class="download-button"
          :href="playerAid.url"
          :download="playerAid.nomeArquivo"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v12"/>
            <path d="m7 10 5 5 5-5"/>
            <path d="M5 16v4h14v-4"/>
          </svg>

          Baixar Player Aid
        </a>

      </div>

      <a
        class="player-aid-image"
        :href="playerAid.url"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`Ampliar Player Aid de ${jogo.name}`"
      >
        <img
          :src="playerAid.url"
          :alt="`Player Aid ilustrado de ${jogo.name}`"
        >
      </a>

      <p class="image-caption">
        Clique na imagem para visualizar em tamanho original.
      </p>

    </section>

    <!-- CASO O ARQUIVO AINDA NÃO EXISTA -->

    <div
      v-else
      class="player-aid-unavailable"
    >
      <h3>Player Aid</h3>

      <p>
        O guia ilustrado deste jogo ainda não está
        disponível.
      </p>
    </div>

    <!-- REGRAS ESCRITAS -->

    <div class="aid-title">
      <h2>Como jogar</h2>
    </div>

    <div class="aid-grid">

      <section
        v-for="[titulo, conteudo] in secoes"
        :id="slug(titulo)"
        :key="titulo"
        class="aid-card"
      >

        <h3>{{ titulo }}</h3>

        <p v-if="conteudo.length === 1">
          {{ conteudo[0] }}
        </p>

        <ul
          v-else
          class="steps"
        >
          <li
            v-for="(linha, index) in conteudo"
            :key="index"
          >
            {{ linha }}
          </li>
        </ul>

      </section>

    </div>

  </article>
</template>