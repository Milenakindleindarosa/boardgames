<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="site-header">
    <div class="header-inner">

      <RouterLink
        class="brand"
        :to="{ name: 'home' }"
      >
        <div class="brand-symbol" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <span>BoardGames</span>
      </RouterLink>

      <nav class="header-nav" aria-label="Menu principal">

        <RouterLink :to="{ name: 'home' }">
          Início
        </RouterLink>

        <RouterLink
          :to="{ name: 'home', hash: '#sobre' }"
        >
          Sobre o projeto
        </RouterLink>

        <RouterLink
          :to="{
            name: 'home',
            hash: '#pensamento-computacional'
          }"
        >
          Pensamento Computacional
        </RouterLink>

        <RouterLink
          :to="{ name: 'home', hash: '#catalogo' }"
        >
          Jogos
        </RouterLink>

      </nav>

    </div>
  </header>
</template>