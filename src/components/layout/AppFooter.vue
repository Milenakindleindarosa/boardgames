<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="site-footer">

    <div class="footer-container">

      <div class="footer-brand">
        <h2>BoardGames</h2>

        <p>
          Jogos de tabuleiro e Pensamento Computacional
        </p>

        <p>
          Projeto de extensão — Instituto Federal Catarinense,
          Campus Araquari.
        </p>
      </div>

      <nav
        class="footer-links"
        aria-label="Navegação do rodapé"
      >
        <RouterLink :to="{ name: 'home' }">
          Início
        </RouterLink>

        <RouterLink
          :to="{ name: 'home', hash: '#sobre' }"
        >
          Sobre o projeto
        </RouterLink>

        <RouterLink
          :to="{ name: 'home', hash: '#catalogo' }"
        >
          Jogos
        </RouterLink>
      </nav>

    </div>

    <div class="footer-bottom">
      Instituto Federal Catarinense — Campus Araquari
    </div>

  </footer>
</template>