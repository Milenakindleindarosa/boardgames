<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">

    <span
      class="not-found-icon"
      aria-hidden="true"
    >
      ⚄
    </span>

    <span class="eyebrow">
      ERRO 404
    </span>

    <h1>Você saiu do tabuleiro!</h1>

    <p>
      A página ou o jogo solicitado não foi encontrado.
    </p>

    <RouterLink
      class="primary"
      :to="{ name: 'home', hash: '#catalogo' }"
    >
      Voltar ao catálogo →
    </RouterLink>

  </div>
</template>