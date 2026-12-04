import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

export function useCarrossel() {
  const trilho = ref(null)
  const inicio = ref(true)
  const fim = ref(true)

  let observer

  function atualizar() {
    const elemento = trilho.value

    if (!elemento) return

    inicio.value = elemento.scrollLeft <= 2

    fim.value =
      elemento.scrollLeft +
      elemento.clientWidth >=
      elemento.scrollWidth - 2
  }

  function mover(direcao) {
    const elemento = trilho.value

    if (!elemento) return

    const reduzirMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    elemento.scrollBy({
      left: direcao * elemento.clientWidth * 0.9,

      behavior: reduzirMovimento
        ? 'auto'
        : 'smooth'
    })
  }

  onMounted(() => {
    atualizar()

    if (
      trilho.value &&
      typeof ResizeObserver !== 'undefined'
    ) {
      observer = new ResizeObserver(atualizar)

      observer.observe(trilho.value)
    }

    window.addEventListener('resize', atualizar)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()

    window.removeEventListener('resize', atualizar)
  })

  return {
    trilho,
    inicio,
    fim,
    atualizar,
    mover
  }
}