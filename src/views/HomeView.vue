<script setup>
import { RouterLink } from 'vue-router'

import AppSection from '@/components/layout/AppSection.vue'
import PilaresGrid from '@/components/layout/PilaresGrid.vue'
import JogosCarrossel from '@/components/jogos/JogosCarrossel.vue'

import { secoes } from '@/data/cartilha'
import { useJogos } from '@/composables/useJogos'

const { jogos } = useJogos()
</script>

<template>
  <div class="home">

    <!-- APRESENTAÇÃO -->

    <section class="hero">

      <div class="hero-container">

        <div class="hero-content">

          <span class="hero-label">
            Instituto Federal Catarinense
          </span>

          <h1>
            Jogos de tabuleiro e
            <em>Pensamento Computacional</em>
          </h1>

          <p>
            Uma cartilha sobre as possibilidades de
            utilização dos jogos de tabuleiro modernos
            no desenvolvimento do Pensamento Computacional.
          </p>

          <RouterLink
            class="primary"
            :to="{ name: 'home', hash: '#catalogo' }"
          >
            Conheça os jogos
            <span aria-hidden="true">→</span>
          </RouterLink>

        </div>

        <!-- ILUSTRAÇÃO DECORATIVA EM CSS -->

        <div
          class="hero-decoration"
          aria-hidden="true"
        >
          <div class="board-pattern"></div>

          <div class="board-card card-one">
            <div class="card-diamond"></div>
          </div>

          <div class="board-card card-two">
            <div class="card-circle"></div>
          </div>

          <div class="board-dice">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div class="board-token token-one"></div>

          <div class="board-token token-two"></div>

        </div>

      </div>

    </section>

    <!-- CONTEÚDO DA CARTILHA -->

    <div class="content-container">

      <AppSection
        id="sobre"
        title="Sobre o projeto"
      >

        <p>
          Esta cartilha integra um projeto de extensão
          do Instituto Federal Catarinense — Campus
          Araquari, financiado pelo Edital nº 2/2026.
        </p>

        <p>
          O material apresenta possibilidades de utilização
          dos jogos de tabuleiro modernos no desenvolvimento
          do Pensamento Computacional.
        </p>

      </AppSection>

      <AppSection
        v-for="secao in secoes"
        :id="secao.id"
        :key="secao.id"
        :title="secao.title"
      >

        <p
          v-for="(paragrafo, index) in secao.paragraphs"
          :key="index"
        >
          {{ paragrafo }}
        </p>

        <PilaresGrid
          v-if="secao.pilares"
          :pilares="secao.pilares"
        />

        <div
          v-if="secao.conclusao"
          class="callout"
        >
          <p>{{ secao.conclusao }}</p>
        </div>

      </AppSection>

      <AppSection
        id="consideracoes"
        title="Considerações finais"
      >

        <p>
          Para utilizar jogos de tabuleiro em atividades
          pedagógicas, é importante considerar:
        </p>

        <ul class="steps">

          <li>
            O planejamento das atividades.
          </li>

          <li>
            O espaço e a infraestrutura disponíveis.
          </li>

          <li>
            A possibilidade de utilizar jogos Print and Play.
          </li>

          <li>
            O conhecimento prévio das regras para evitar
            experiências negativas durante as partidas.
          </li>

        </ul>

      </AppSection>

    </div>

    <!-- CARROSSEL DOS JOGOS -->

    <section
      id="catalogo"
      class="catalog-section"
    >

      <div class="catalog-container">

        <h2>Jogos de tabuleiro</h2>

        <p class="catalog-description">
          Selecione um jogo para consultar suas regras,
          informações e seu Player Aid.
        </p>

        <JogosCarrossel :jogos="jogos" />

      </div>

    </section>

  </div>
</template>