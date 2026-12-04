const arquivos = import.meta.glob(
  '../assets/player-aids/*',
  {
    eager: true,
    import: 'default',
    query: '?url'
  }
)

function normalizar(nome) {
  return String(nome)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

const nomesAlternativos = {
  'coffee-rush': [
    'Coffe Rush',
    'Coffee Rush'
  ],

  'draftossauros': [
    'draftosaurus',
    'draftossauros',
    'draftosaur',
    'draftosauros'
  ]
}

const playerAids = Object.entries(arquivos)
  .filter(([caminho]) =>
    /\.(png|jpg|jpeg|webp|avif|svg)$/i.test(caminho)
  )
  .map(([caminho, url]) => {
    const nomeArquivo = caminho.split('/').pop()

    const nomeSemExtensao = nomeArquivo.replace(
      /\.[^.]+$/,
      ''
    )

    const identificador = normalizar(nomeSemExtensao)
      .replace(/playeraid.*$/, '')

    return {
      nomeArquivo,
      identificador,
      url
    }
  })

export function usePlayerAid() {
  function obterPlayerAid(jogo) {
    const nomes = [
      jogo.name,
      jogo.id,
      ...(nomesAlternativos[jogo.id] || [])
    ].map(normalizar)

    return playerAids.find(arquivo =>
      nomes.includes(arquivo.identificador)
    ) || null
  }

  return {
    obterPlayerAid
  }
}