import { computed, ref } from 'vue'

import { jogos } from '@/data/jogos'
import { normalizar } from '@/utils/formatters'

const imagens = import.meta.glob(
  '../assets/images/*',
  {
    eager: true,
    import: 'default',
    query: '?url'
  }
)

const nomesAlternativos = {
  'draftossauros': [
    'Draftossauros',
    'draftossauros'
  ],

  'dr-eureka': [
    'Dr Eureka',
    'Dr. Eureka',
    'Doctor Eureka'
  ],

  'brick-like-this': [
    'Brick Like This',
    'Brick Like This!'
  ],

  'coffee-rush': [
    'Coffee Rush',
    'Coffe Rush'
  ],

  'ticket-to-ride': [
    'Ticket to Ride',
    'Ticket to Ride San Francisco'
  ]
}

const cores = [
  '#24594A',
  '#D95D50',
  '#457B9D',
  '#8165A5',
  '#B85265',
  '#548653',
  '#388C95',
  '#656B9C',
  '#986F45',
  '#849447',
  '#715797',
  '#BD7954',
  '#437C9A',
  '#C65A49',
  '#477867',
  '#B98835'
]

function normalizarArquivo(nome) {
  return normalizar(nome)
    .replace(/[^a-z0-9]/g, '')
}

const capas = Object.entries(imagens)
  .filter(([caminho]) =>
    /\.(png|jpg|jpeg|webp|avif|svg|jfif)$/i.test(caminho)
  )
  .map(([caminho, url]) => {
    const nomeArquivo = caminho.split('/').pop()

    const nomeSemExtensao = nomeArquivo.replace(
      /\.[^.]+$/,
      ''
    )

    return {
      nomeArquivo,
      identificador: normalizarArquivo(nomeSemExtensao),
      url
    }
  })

function criarImagemProvisoria(nome, index) {
  const cor = cores[index % cores.length]

  const nomeSeguro = nome
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const svg = `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="600"
      height="600"
      viewBox="0 0 600 600"
    >
      <defs>
        <pattern
          id="tabuleiro"
          width="80"
          height="80"
          patternUnits="userSpaceOnUse"
        >
          <rect
            width="40"
            height="40"
            fill="white"
            opacity=".08"
          />

          <rect
            x="40"
            y="40"
            width="40"
            height="40"
            fill="white"
            opacity=".08"
          />
        </pattern>
      </defs>

      <rect
        width="600"
        height="600"
        rx="24"
        fill="${cor}"
      />

      <rect
        width="600"
        height="600"
        fill="url(#tabuleiro)"
      />

      <g transform="rotate(12 345 230)">
        <rect
          x="280"
          y="110"
          width="155"
          height="220"
          rx="18"
          fill="#D95D50"
          stroke="#302B27"
          stroke-width="5"
        />

        <path
          d="M357 145 L408 220 L357 295 L306 220 Z"
          fill="#FFF8E7"
        />
      </g>

      <g transform="rotate(-14 220 220)">
        <rect
          x="130"
          y="130"
          width="175"
          height="175"
          rx="24"
          fill="#FFF8E7"
          stroke="#302B27"
          stroke-width="5"
        />

        <g fill="${cor}">
          <circle cx="170" cy="170" r="13"/>
          <circle cx="265" cy="170" r="13"/>
          <circle cx="217" cy="217" r="13"/>
          <circle cx="170" cy="265" r="13"/>
          <circle cx="265" cy="265" r="13"/>
        </g>
      </g>

      <circle
        cx="390"
        cy="340"
        r="45"
        fill="#F2C14E"
        stroke="#302B27"
        stroke-width="5"
      />

      <circle
        cx="390"
        cy="340"
        r="28"
        fill="none"
        stroke="#302B27"
        stroke-width="3"
      />

      <text
        x="300"
        y="450"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="34"
        font-weight="bold"
        fill="white"
      >
        ${nomeSeguro}
      </text>

      <text
        x="300"
        y="495"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-size="15"
        letter-spacing="2"
        fill="white"
      >
        IMAGEM PROVISÓRIA
      </text>
    </svg>
  `

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function obterImagem(jogo, index) {
  const nomes = [
    jogo.id,
    jogo.name,
    ...(nomesAlternativos[jogo.id] || [])
  ].map(normalizarArquivo)

  const sufixos = [
    '',
    'capa',
    'caixa',
    'cover',
    'box',
    'imagem'
  ]

  const capa = capas.find(arquivo =>
    nomes.some(nome =>
      sufixos.some(sufixo =>
        arquivo.identificador === nome + sufixo ||
        arquivo.identificador === sufixo + nome
      )
    )
  )

  return capa?.url || criarImagemProvisoria(
    jogo.name,
    index
  )
}

const catalogo = jogos.map((jogo, index) => ({
  ...jogo,

  imagem: obterImagem(jogo, index),

  descricao: jogo.data.Descrição.join(' ')
}))

export function useJogos() {
  const busca = ref('')

  const filtrados = computed(() =>
    catalogo.filter(jogo =>
      normalizar(jogo.name).includes(
        normalizar(busca.value.trim())
      )
    )
  )

  function obterJogo(id) {
    return catalogo.find(
      jogo => jogo.id === id
    )
  }

  function vizinhos(id) {
    const index = catalogo.findIndex(
      jogo => jogo.id === id
    )

    if (index < 0) {
      return {}
    }

    return {
      anterior: catalogo[index - 1],
      proximo: catalogo[index + 1]
    }
  }

  return {
    jogos: catalogo,
    busca,
    filtrados,
    obterJogo,
    vizinhos
  }
}