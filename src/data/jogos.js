function linhas(texto) {
  return texto
    .trim()
    .split('\n')
    .map(linha => linha.trim())
    .filter(Boolean)
}

function criarJogo(name, id, data) {
  return {
    name,
    id,
    image: `${id}.svg`,
    data: Object.fromEntries(
      Object.entries(data).map(([chave, valor]) => [
        chave,
        linhas(valor)
      ])
    )
  }
}

export const jogos = [
  criarJogo('Azul', 'azul', {
    Jogadores: '2 a 4',
    Tempo: '~30 a 45 min',

    Descrição: `Azul é um jogo de estratégia inspirado nos azulejos portugueses. Os participantes representam artesãos responsáveis por decorar a parede de um palácio, escolhendo peças coloridas e organizando-as em seus tabuleiros. O objetivo é formar combinações vantajosas e conquistar a maior pontuação.`,

    Preparação: `Cada jogador recebe um tabuleiro e um marcador de pontuação. Colocam-se 5, 7 ou 9 fábricas conforme o número de participantes, com quatro azulejos em cada uma.`,

    Turno: `O jogador escolhe todos os azulejos de uma mesma cor de uma fábrica ou do centro da mesa e os organiza em uma linha de preparação. Ao final da rodada, as linhas completas permitem transferir azulejos para a parede. Peças excedentes geram penalidades.`,

    Pontuação: `Os azulejos colocados na parede pontuam conforme suas conexões horizontais e verticais. Ao final da partida, são concedidos bônus de 2 pontos por linha horizontal completa, 7 por coluna completa e 10 por conjunto completo de uma cor.`,

    'Fim de jogo': `A partida termina após a rodada em que alguém completa uma linha horizontal de cinco azulejos na parede. Vence quem tiver a maior pontuação.`
  }),

  criarJogo('Brick Like This', 'brick-like-this', {
    Jogadores: '2 a 8',
    Tempo: '~15 min',

    Descrição: `Um jogo para se jogar em duplas que envolve comunicação e construção com peças LEGO. Um jogador observa uma carta com um modelo e precisa descrevê-lo, enquanto o parceiro tenta montá-lo sem poder visualizar a imagem. Todos os grupos competem simultaneamente.`,

    Preparação: `
      Separe as cartas de modelos em quatro montes, identificados pelos valores 5, 6, 7 e 8. Embaralhe cada monte e deixe-o com o número voltado para cima.
      Coloque as peças LEGO e a ampulheta de 30 segundos ao alcance de todos.
      Forme equipes de duas pessoas, até quatro equipes. Cada dupla escolhe quem será o instrutor e quem será o construtor, podendo trocar os papéis após cada rodada.
      As cartas de desafio adicional são opcionais e podem ser acrescentadas quando os jogadores já dominarem as regras básicas.
    `,

    Turno: `
      Cada instrutor escolhe uma carta de modelo do monte de dificuldade desejado, sem olhar a imagem antes do início.
      Quando todos estiverem prontos, os instrutores observam as cartas e explicam verbalmente aos construtores como montar os modelos.
      Somente o instrutor pode ver a carta e somente o construtor pode tocar nas peças LEGO. A dupla pode conversar, mas não pode apontar nem mostrar a carta.
      A primeira equipe a acreditar ter concluído anuncia “Feito!” e vira a ampulheta. Ela para de construir; as demais têm mais 30 segundos para terminar.
      Quando o tempo terminar, todas as duplas comparam suas construções com as cartas e desmontam as peças antes da próxima rodada.
    `,

    Pontuação: `
      Cada dupla que reproduzir corretamente sua carta recebe a quantidade de pontos indicada no verso: 5, 6, 7 ou 8.
      Construções incorretas não pontuam. Ser a primeira dupla a terminar não concede pontos extras no modo básico.
      Se estiverem usando cartas de desafio, a primeira dupla a terminar corretamente também pode receber os pontos adicionais previstos nelas.
    `,

    'Fim de jogo': `
      O jogo termina após seis rodadas ou todos os jogadores terem jogado com cada um dos outros duas vezes.
      Vence a pessoa ou dupla com a maior soma de pontos; empates são compartilhados.
      Com dois ou três participantes, há uma variante cooperativa de dez minutos, em vez da disputa padrão entre equipes.
    `
  }),

  criarJogo('Coffee Rush', 'coffee-rush', {
    Jogadores: '2 a 4',
    Tempo: '~30 min',

    Descrição: `Os jogadores são baristas que precisam preparar bebidas e atender pedidos antes que os clientes percam a paciência. É necessário planejar trajetos no tabuleiro de ingredientes, administrar os pedidos e utilizar melhorias para conquistar a melhor avaliação do café.`,

    Preparação: `
      Posicione o tabuleiro de ingredientes no centro da mesa e deixe ingredientes, fichas de movimento extra e baralho de pedidos ao alcance de todos.
      Cada jogador escolhe uma cor e recebe seu tabuleiro individual, três xícaras, suas fichas de melhoria e seu peão.
      Embaralhe as cartas de pedido. O primeiro jogador recebe duas cartas na posição 1 e uma na posição 2 de sua fila; os demais recebem uma carta em cada uma dessas posições.
      Posicione os peões no tabuleiro de ingredientes, começando pelo jogador à direita do primeiro e seguindo em sentido anti-horário. Cada jogador já recebe o ingrediente do espaço inicial.
      Em partidas com dois jogadores, cada participante usa dois peões; durante o próprio turno, movimenta apenas um deles.
    `,

    Turno: `
      No começo do turno, o jogador pode ativar uma melhoria ao descartar três cartas de pedido já concluídas. A melhoria permanece ativa até o fim da partida.
      Mova seu peão de 1 a 3 casas, normalmente na horizontal ou vertical, coletando um ingrediente de cada casa visitada. Fichas de movimento extra permitem avançar mais casas.
      Distribua os ingredientes entre suas xícaras e conclua quantos pedidos conseguir, desde que os ingredientes correspondam exatamente aos das cartas.
      Cada pedido concluído faz outros jogadores receberem novos pedidos (conforme a quantidade de participantes). Pedidos especiais podem conceder fichas de movimento extra.
      Ao terminar o turno, avance os pedidos pendentes uma posição em sua fila. Os que ultrapassarem a quarta posição tornam-se penalidades.
    `,

    Pontuação: `
      Cada pedido concluído vale +1 ponto de avaliação.
      Cada melhoria ativada vale +2 pontos.
      Cada pedido perdido vale -1 ponto.
      Em caso de empate, vence quem concluiu mais pedidos; persistindo o empate, quem tiver mais fichas de movimento extra. Se ainda houver empate, a vitória é compartilhada.
    `,

    'Fim de jogo': `
      O fim é acionado quando o baralho de pedidos se esgota ou algum jogador acumula cinco penalidades.
      Complete os turnos restantes necessários para que todos tenham jogado a mesma quantidade e compare a pontuação final.
    `
  }),

  criarJogo('Dixit', 'dixit', {
    Jogadores: '3 a 8',
    Tempo: '~30 min',

    Descrição: `É um jogo em que os participantes usam imaginação, criatividade e interpretação para associar imagens a pistas. O narrador deve oferecer uma dica que não seja nem fácil nem difícil demais, para que apenas parte dos jogadores descubra sua carta.`,

    Preparação: `
      Monte o tabuleiro de pontuação; cada jogador escolhe um coelho e o disco de votação correspondente e coloca seu marcador no início da trilha.
      Embaralhe as cartas e distribua seis para cada participante, mantendo-as escondidas. Forme uma pilha de compras com as restantes.
      Escolha o primeiro narrador. Com três jogadores: cada um começa com sete cartas; cada jogador que não for o narrador apresenta duas cartas na rodada.
    `,

    Turno: `
      O narrador escolhe uma carta de sua mão sem revelá-la e anuncia uma pista, que pode ser uma palavra, frase ou outra referência.
      Cada outro jogador escolhe, em segredo, a carta de sua mão que melhor combina com a pista e a entrega ao narrador.
      O narrador embaralha todas as cartas recebidas com a sua e as revela em posições numeradas.
      Os demais votam secretamente na imagem que acreditam pertencer ao narrador; ninguém pode votar na própria carta.
      Revele os votos, identifique a carta do narrador, calcule os pontos e reponha a mão de cada jogador. O próximo narrador é o participante à esquerda.
    `,

    Pontuação: `
      Se todos ou nenhum dos jogadores acertarem a carta, o narrador recebe 0 ponto e cada outro jogador recebe 2 pontos.
      Se apenas parte dos jogadores acertar, o narrador recebe 3 pontos e cada jogador que acertou também recebe 3 pontos.
      Além disso, cada participante, exceto o narrador, ganha 1 ponto por voto recebido em sua própria carta.
    `,

    'Fim de jogo': `
      Ao final da rodada em que alguém alcançar ou ultrapassar 30 pontos, a partida termina.
      Vence quem possuir mais pontos; em caso de empate, a vitória é compartilhada.
    `
  }),

  criarJogo('Dobro', 'dobro', {
    Jogadores: '2 a 6',
    Tempo: '15 a 20 min',

    Descrição: `Dobro é um jogo de cartas que combina raciocínio lógico, estratégia e tomada de decisões. Os jogadores precisam descartar cartas de valores iguais ou superiores ao valor em jogo, podendo combinar duas cartas iguais para alcançar o valor necessário. Quando não conseguem ou não desejam realizar uma jogada, devem recolher as cartas da mesa. O objetivo é acumular o menor número possível de cartas e conquistar a maior pontuação ao final de três rodadas.`,

    Preparação: `
      Coloque a carta de Sentido no centro da mesa, com o sentido horário voltado para cima.
      Posicione a carta de Esquecido ao lado.
      Embaralhe as cartas restantes e distribua 6 para cada jogador. Em partidas com 6 jogadores, distribua apenas 5 cartas.
      Coloque as cartas restantes viradas para baixo, formando a pilha de compras.
      Escolha aleatoriamente o primeiro jogador.
    `,

    Turno: `
      O jogador deve realizar uma das seguintes ações:
      Jogar uma carta: deve possuir valor igual ou superior ao valor atual da mesa. Caso seja igual, seu valor será dobrado.
      Jogar duas cartas iguais: a soma dos valores deve ser igual ou superior ao valor atual. Caso seja exatamente igual, o resultado será dobrado.
      Jogar uma carta especial: respeitando seu efeito.
      Recolher as cartas: caso não consiga ou não queira realizar uma jogada, deve recolher todas as cartas da mesa e colocá-las em sua pilha de pontuação.
      As cartas especiais possuem os seguintes efeitos:
      Curinga: pode representar qualquer valor entre 2 e 12, respeitando as regras de jogada.
      Passa a vez: passa a vez para o próximo jogador sem alterar o valor atual.
      Inverte o sentido: passa a vez e inverte o sentido da partida.
      Após realizar uma jogada, o jogador deve anunciar o novo valor e comprar cartas até voltar a ter 6 na mão (5 em partidas com 6 jogadores), enquanto houver cartas disponíveis.
      Caso esqueça de repor sua mão, deverá receber a carta de Esquecido. Quem estiver com ela ao final da rodada perderá 1 ponto.
      Quando um jogador recolhe todas as cartas da mesa, uma nova sequência de jogadas, chamada Escalada, é iniciada por ele.
    `,

    Pontuação: `
      Ao final de cada rodada, os jogadores contam a quantidade de cartas acumuladas em suas pilhas de pontuação.
      A pontuação é determinada pela classificação:
      Maior quantidade de cartas: 1 ponto.
      Segunda maior quantidade: 2 pontos.
      Terceira maior quantidade: 3 pontos.
      E assim sucessivamente, até a sexta posição.
      Em caso de empate na quantidade de cartas, os jogadores recebem a mesma pontuação, pulando as posições seguintes.
      O jogador que terminar a rodada com a carta de Esquecido perde 1 ponto.
      Os pontos são acumulados ao longo das três rodadas.
    `,

    'Fim de jogo': `
      Quando a pilha de compras acabar, os jogadores continuam realizando seus turnos sem comprar novas cartas.
      A rodada termina imediatamente quando um jogador ficar sem cartas na mão.
      As cartas restantes nas mãos dos jogadores e na mesa são descartadas, sem contar na pontuação.
      Após três rodadas, o jogador com a maior pontuação acumulada vence.
      Em caso de empate, vence aquele que acumulou menos cartas na terceira rodada. Se persistir, a vitória é compartilhada.
    `,

    'Regras para 2 jogadores': `
      Retire do jogo a carta de Sentido e as duas cartas de Inverte o Sentido.
      Antes de cada rodada, retire 10 cartas aleatórias da pilha de compras, sem revelá-las.
      As cartas retiradas devem voltar ao baralho na preparação da rodada seguinte.
    `
  }),

  criarJogo('Draftossauros', 'draftossauros', {
    Jogadores: '2 a 5',
    Tempo: '~15 min',

    Descrição: `Draftossauros é um jogo de estratégia em que os participantes precisam organizar dinossauros em diferentes cercados de um parque. Cada espaço possui regras específicas de pontuação, enquanto um dado determina restrições para o posicionamento das peças. O objetivo é planejar a distribuição dos dinossauros para construir o parque mais atrativo e conquistar a maior pontuação.`,

    Preparação: `
      Distribua um tabuleiro para cada jogador.
      Coloque os dinossauros na bolsa de acordo com o número de jogadores:
      2 jogadores: 48 dinos, remova 2 dinos de cada espécie.
      3 jogadores: 36 dinos, remova 4 dinos de cada espécie.
      4 jogadores: 48 dinos, remova 2 dinos de cada espécie.
      5 jogadores: 60 dinos (todos), 10 de cada espécie.
      Cada jogador pega aleatoriamente 6 dinossauros da bolsa.
    `,

    Turno: `
      O jogador que tem o dado de alocação faz o lançamento definindo a regra de alocação para os demais jogadores, exceto ele mesmo.
      Todos os jogadores escolhem o dinossauro que irão posicionar no parque e o revelam ao mesmo tempo colocando-o no seu tabuleiro.
      Depois, cada jogador passa os dinossauros restantes em sua mão para o jogador à sua esquerda, sem revelá-los para os demais jogadores.
      O jogador com o dado de colocação também passa para o jogador à sua esquerda.
    `,

    'Fim da rodada': `
      A rodada termina quando todos os jogadores tiverem 6 dinossauros no seu parque.
      Os jogadores pegam novamente 6 dinossauros da bolsa.
      A segunda rodada é jogada da mesma forma que a primeira.
    `,

    Pontuação: `A pontuação é calculada conforme o cercado em que estão dispostos os dinossauros. Cada cercado possui sua regra individual, descrita no tabuleiro.`,

    'Fim de jogo': `
      O jogo se encerra quando cada jogador tiver 12 dinossauros em seu parque.
      Em caso de empate o jogador com maior quantidade de T-Rex será o vencedor.
    `
  }),

  criarJogo('Dr Eureka', 'dr-eureka', {
    Jogadores: '1 a 4 (Competitivo 2 a 4)',
    Tempo: '~15 min',

    Descrição: `Os jogadores são cientistas que tentam reproduzir fórmulas coloridas, transferindo bolinhas entre tubos de ensaio sem encostar nelas com as mãos nem deixá-las cair. O desafio combina raciocínio espacial, planejamento e destreza.`,

    Preparação: `
      Embaralhe as cartas de desafio e coloque-as no centro da mesa, viradas para baixo.
      Cada jogador recebe três tubos e seis bolinhas: duas de cada cor.
      Coloque inicialmente duas bolinhas da mesma cor em cada tubo, seguindo a mesma ordem de cores para todos os jogadores.
    `,

    Turno: `
      Revele a carta de desafio do topo do monte.
      Todos jogam ao mesmo tempo, transferindo bolinhas de um tubo para outro para reproduzir exatamente o modelo da carta, da esquerda para a direita e de baixo para cima.
      É permitido trocar os tubos de posição ou virá-los, desde que as bolinhas não sejam tocadas diretamente nem caiam.
      Quem completar primeiro anuncia “Eureka!”. Os outros conferem sua solução.
      Quem tocar uma bolinha, derrubá-la ou anunciar uma solução errada fica fora da rodada atual.
      Para a próxima rodada, mantenha as bolinhas nas posições em que terminaram; apenas devolva todos os tubos à posição vertical.
    `,

    Pontuação: `
      Quem resolver corretamente o desafio primeiro recebe a carta, que vale 1 ponto.
      As cartas conquistadas representam os pontos dos participantes.
    `,

    'Fim de jogo': `
      Vence o primeiro jogador que conquistar cinco cartas de desafio.
      No modo individual, o objetivo é resolver os desafios com a menor quantidade possível de movimentos, sem disputa por pontos.
    `
  }),

  criarJogo('Fantasma Blitz', 'fantasma-blitz', {
    Jogadores: '2 a 8',
    Tempo: '~20 a 30 min',

    Descrição: `Jogo de velocidade e percepção visual em que os jogadores devem identificar e pegar o objeto correto a partir de cartas com figuras e cores. A resposta pode ser um objeto mostrado com sua cor verdadeira ou um objeto que não apareça na carta e cuja cor também não esteja representada nela.`,

    Preparação: `
      Coloque no centro da mesa os cinco objetos: fantasma branco, cadeira vermelha, garrafa verde, livro azul e rato cinza.
      Embaralhe as 60 cartas e forme um monte virado para baixo.
      Posicione os participantes de modo que todos consigam alcançar os objetos.
    `,

    Turno: `
      Revele uma carta para todos ao mesmo tempo.
      Se a carta mostrar um objeto em sua cor real, os jogadores devem pegá-lo rapidamente.
      Caso nenhum dos objetos esteja ilustrado com sua cor real, deve-se pegar o único objeto cujo formato e cuja cor não aparecem na carta.
      Cada jogador pode tentar pegar somente um objeto, usando uma mão.
      Quem pegar corretamente recebe a carta revelada. Quem pegar um objeto errado perde uma carta já conquistada, caso tenha alguma.
      Uma nova carta é revelada e todos participam novamente.
    `,

    Pontuação: `
      Cada carta conquistada vale 1 ponto.
      Cartas perdidas por erros deixam de contar para quem as possuía.
    `,

    'Fim de jogo': `
      A partida termina quando todas as cartas do monte tiverem sido reveladas.
      Vence o jogador com a maior quantidade de cartas.
    `
  }),

  criarJogo('Jenga', 'jenga', {
    Jogadores: '1 ou mais',
    Tempo: '~10 a 20 min',

    Descrição: `Jogo de equilíbrio e destreza em que os participantes retiram blocos de uma torre de madeira e os recolocam no topo. Cada movimento altera a estabilidade da estrutura, exigindo observação, avaliação de riscos e precisão.`,

    Preparação: `
      Utilize os 54 blocos para montar uma torre com 18 andares de três peças cada.
      Em cada novo andar, posicione as peças em direção perpendicular às do andar anterior.
      Coloque a torre em uma superfície firme e plana. Quem montou a estrutura pode começar a partida.
    `,

    Turno: `
      Retire apenas um bloco de um andar permitido, abaixo do andar completo mais alto, usando somente uma mão de cada vez.
      É permitido tocar nos blocos para testar quais estão mais soltos, mas as peças deslocadas devem ser reposicionadas se não forem escolhidas.
      Coloque o bloco retirado no topo, mantendo a orientação perpendicular em relação ao andar inferior.
      Complete um andar de três peças antes de começar outro. A vez termina quando o próximo participante toca na torre ou após cerca de dez segundos.
    `,

    Pontuação: `
      O modo competitivo tradicional não utiliza pontos.
      O objetivo é permanecer na partida sem provocar a queda da estrutura.
    `,

    'Fim de jogo': `
      A partida termina quando a torre ou algum bloco cair durante a jogada.
      O jogador que provocou a queda perde; vence o último participante que concluiu sua jogada sem derrubá-la.
      No jogo individual, tente superar sua própria marca de altura ou de movimentos.
    `
  }),

  criarJogo('Kingdomino', 'kingdomino', {
    Jogadores: '2 a 4',
    Tempo: '~15 min',

    Descrição: `Kingdomino é um jogo inspirado no dominó onde os jogadores tomam decisões estratégicas para construir o melhor reino de todos.`,

    Preparação: `
      Cada jogador escolhe seu peão e recebe uma base e castelo da cor escolhida. Caso esteja jogando em apenas dois, cada um deve pegar dois peões da mesma cor ao invés de só um.
      Separe a quantidade de peças, de forma aleatória, a serem usadas para montar o reino de acordo com a quantidade de jogadores:
      2 jogadores: 24 peças.
      3 jogadores: 36 peças.
      4 jogadores: 48 peças.
      Embaralhe todas as peças.
      Primeiro devem ser retiradas quatro peças (se estiver jogando com três jogadores, retire apenas três), de forma aleatória, e serão posicionadas da menor para a maior; após ordenar, vire-as.
      Um jogador deve sortear a ordem de escolhas da rodada utilizando os peões.
      Os jogadores devem escolher a peça que desejam na ordem em que foram sorteados.
    `,

    Turno: `
      Escolhida a primeira peça, retire a mesma quantidade de peças e organize-as da mesma forma.
      O jogador que ficou com a peça de menor valor escolhe primeiro nessa rodada; depois é só seguir indo da menor peça para a maior.
      Escolhida a nova peça, o jogador deve adicionar a peça escolhida anteriormente ao seu reino.
      Lembre-se: o seu reino não pode passar de um quadrado 5×5 e, assim como no dominó, você só pode juntar as peças caso um dos lados possua o mesmo terreno que a peça com a qual deseja juntá-la. A única exceção é para a base do seu castelo.
    `,

    Pontuação: `
      A pontuação é feita da seguinte forma: número de coroas daquela propriedade multiplicado pela quantidade de quadrados daquele mesmo local.
      Sem coroa = 0 pontos.
      Se houver mais de um lugar com o mesmo terreno, por exemplo, dois terrenos de florestas que não se ligam horizontal ou verticalmente a pontuação de ambos deve ser feita de maneira separada.
      Peças descartadas não contam na pontuação.
      A pontuação final será a soma de todos os terrenos do reino.
    `,

    'Fim de jogo': `
      Quando não houver mais dominós para formar novas fileiras, cada jogador posiciona o último dominó escolhido, respeitando as regras de conexão e tamanho do reino.
      Some os pontos de todas as propriedades e aplique os bônus opcionais, caso tenham sido escolhidos antes da partida.
      Vence o jogador com mais pontos. Em caso de empate, vence quem tiver a maior propriedade conectada; persistindo o empate, vence quem tiver mais coroas. Se continuar empatado, a vitória é compartilhada.
    `,

    'Regras opcionais': `
      Duelo implacável (apenas 2 jogadores): ao invés de utilizar apenas 24 peças, os jogadores utilizam todas as 48 peças para criarem um reino 7×7.
      Dinastia: a melhor de três.
      Reino Central: se o castelo estiver no centro do seu reino, você ganha +10 pontos.
      Harmonia: +5 pontos caso não tenha descartado nenhuma peça.
    `
  }),

  criarJogo('Magic Maze', 'magic-maze', {
    Jogadores: '1 a 8',
    Tempo: '~15 min',

    Descrição: `Magic Maze é um jogo cooperativo em tempo real no qual os jogadores precisam controlar quatro heróis que exploram um shopping em busca de equipamentos. Cada participante possui ações específicas e deve colaborar com os demais sem utilizar a comunicação verbal durante a maior parte da partida. O objetivo é encontrar os equipamentos e conduzir todos os personagens até as saídas antes que o tempo termine.`,

    Preparação: `
      Coloque a peça inicial no centro da mesa.
      Posicione os 4 heróis nos espaços centrais.
      Separe as peças do shopping do cenário escolhido.
      Distribua as fichas de ação conforme o número de jogadores.
      Coloque a ampulheta à vista de todos.
    `,

    Turno: `
      No Magic Maze, todos jogam ao mesmo tempo, mas só podem realizar as ações que estiverem em sua ficha.
      Possíveis ações:
      Mover um herói em determinada direção.
      Usar escadas rolantes.
      Explorar novas áreas.
      Só pode ser feita se o herói estiver na cor certa do espaço de exploração. Depois de aberta, qualquer herói pode atravessar.
      Usar vórtices (apenas antes do roubo).
      Regras:
      Não é permitido falar, apontar ou dar sinais.
      O peão “Faça Alguma Coisa!” pode ser colocado na frente de alguém para indicar que ele deve agir.
    `,

    Progresso: `
      Vire a ampulheta e inicie o jogo.
      Cada espaço de ampulheta só pode ser usado uma vez. Coloque uma ficha de “Fora de Serviço” sobre ele após o uso.
      Toda vez que a ampulheta é virada, vocês podem discutir estratégias livremente até que alguém realize uma nova ação.
      Explore o shopping até que cada herói alcance seu item.
      Quando todos chegarem, vire a ficha de Roubo.
      Agora todos devem escapar pelas saídas correspondentes antes que o tempo termine.
    `,

    'Fim de jogo': `
      A partida termina imediatamente quando:
      O tempo da ampulheta se esgota (derrota).
      Todos os heróis escapam corretamente (vitória).
    `
  }),

  criarJogo('Nekojima', 'nekojima', {
    Jogadores: '1 a 5',
    Tempo: '~15 a 30 min',

    Descrição: `Jogo de equilíbrio em que os participantes expandem uma rede elétrica na ilha dos gatos. É preciso posicionar postes ligados por fios, respeitando os distritos sorteados, sem derrubar a estrutura ou permitir contatos proibidos entre os cabos.`,

    Preparação: `
      Coloque o tabuleiro circular, dividido em quatro distritos, no centro da mesa.
      Ponha na bolsa todos os cubos coloridos e pretos.
      Separe por cor os pares de postes interligados por fios e deixe à disposição os dois dados, os gatos e o marcador de níveis.
      Escolha entre o modo competitivo (evitar ser quem derruba a instalação) e o cooperativo (alcançar o maior nível possível).
    `,

    Turno: `
      Lance os dois dados para definir os dois distritos onde as extremidades do novo conjunto de postes deverão ficar.
      Retire um cubo colorido da bolsa e escolha um par de postes cujo fio tenha a mesma cor. Se tirar um cubo preto, reserve-o e retire outro até obter uma cor.
      Posicione um poste em cada distrito indicado, apoiando-os no tabuleiro ou sobre estruturas já existentes, sem tocar diretamente nos fios com as mãos.
      Os fios não podem tocar outros fios, postes ou o tabuleiro; os postes devem permanecer equilibrados, sem ultrapassar os limites permitidos.
      Cubos pretos implicam pendurar gatos nos fios: no modo cooperativo, o jogador faz isso em seu turno; no competitivo, entrega a penalidade a outro jogador, que pendurará o gato em seu próprio turno.
      Quando a instalação estiver correta, registre no marcador os cubos de cor utilizados e passe a vez. Os cubos pretos também são colocados no marcador quando os gatos correspondentes são pendurados corretamente.
    `,

    Pontuação: `
      Não há pontuação tradicional por jogador.
      No modo cooperativo, o marcador registra os níveis alcançados: cada conjunto de quatro cubos completa um nível, até sete.
      No competitivo, o objetivo é não ser responsável pela queda da estrutura.
    `,

    'Fim de jogo': `
      A partida termina quando a instalação ou um conjunto de postes cai.
      No modo competitivo, quem provocou a queda é o único perdedor; os demais vencem.
      No modo cooperativo, o grupo avalia o nível alcançado e pode tentar superar sua marca até completar os sete níveis.
    `
  }),

  criarJogo('Recto Verso', 'recto-verso', {
    Jogadores: '2 a 6',
    Tempo: '~30 min',

    Descrição: `Jogo de construção e comunicação em que dois participantes devem montar um edifício com blocos de madeira. Cada um enxerga apenas um lado do modelo e precisa orientar o parceiro para reproduzir corretamente as duas perspectivas antes que o tempo acabe.`,

    Preparação: `
      Escolha o nível de dificuldade: cartas azuis para o modo normal e roxas para o difícil. No modo normal, a peça vermelha não é utilizada.
      Prepare a caixa com o tabuleiro de construção no centro da mesa e deixe ao lado todas as peças de madeira usadas no nível escolhido.
      Em partidas de três a seis jogadores, distribua os marcadores pessoais e as fichas de parceiros conforme o número de jogadores; deixe disponíveis as fichas de pontuação.
      Separe um cronômetro e embaralhe as cartas de edifício do nível escolhido.
      Com dois jogadores, use o lado cooperativo do tabuleiro e a trilha de sete desafios.
    `,

    Turno: `
      Em partidas de três a seis jogadores, o jogador da vez revela uma ficha de parceiro virada para baixo, definindo com quem formará dupla.
      Um participante de fora da dupla coloca uma carta de edifício no suporte, mantendo seus dois lados ocultos até o início do cronômetro.
      Cada jogador da dupla visualiza somente sua face da carta, sem olhar a perspectiva do outro.
      Os parceiros podem conversar, apontar e movimentar os blocos livremente dentro do espaço de construção de 4×4, mas devem utilizar todas as peças disponíveis e não podem deixar blocos suspensos sem apoio.
      Quando ambos acreditarem que o prédio está correto, anunciam “Recto!” e “Verso!”. O cronômetro é interrompido e a construção é conferida.
    `,

    Pontuação: `
      Se as duas perspectivas coincidirem exatamente com a carta, cada integrante da dupla recebe a pontuação indicada para o tempo gasto, conforme a tabela na lateral da caixa.
      Se houver erro, a dupla não marca pontos naquele turno.
      O modo de dois jogadores é cooperativo e não usa a pontuação competitiva: a dupla tenta superar sete desafios com limites de tempo decrescentes.
    `,

    'Fim de jogo': `
      Com três a seis jogadores, a partida acaba quando todas as fichas de parceiros de todos os participantes tiverem sido reveladas; vence quem somar mais pontos.
      Com dois jogadores, a dupla vence ao superar os sete estágios no tempo estabelecido. Se falhar em um estágio, recomeça a sequência de desafios.
    `
  }),

  criarJogo('Speed Cups', 'speed-cups', {
    Jogadores: '2 a 4',
    Tempo: '~15 min',

    Descrição: `Jogo de observação e agilidade em que todos tentam organizar cinco copos coloridos conforme a sequência apresentada em cartas. Os desenhos podem exigir uma disposição horizontal ou uma pilha vertical.`,

    Preparação: `
      Distribua cinco copos, um de cada cor, para cada jogador.
      Embaralhe as cartas de desafio e forme um monte virado para baixo no centro da mesa.
      Coloque o sino em uma posição que todos consigam alcançar.
    `,

    Turno: `
      Revele uma carta de desafio para que todos possam vê-la.
      Simultaneamente, todos organizam seus copos na ordem de cores mostrada, respeitando a disposição horizontal ou vertical da figura.
      Quem terminar primeiro toca o sino. Confira se sua sequência está correta.
      Se houver erro, verifique os copos dos demais participantes na ordem em que tocarem o sino, conforme as regras da edição utilizada.
      O vencedor do desafio fica com a carta e uma nova rodada começa.
    `,

    Pontuação: `
      Cada carta de desafio conquistada vale 1 ponto.
      Ao final, conte as cartas ganhas por cada jogador.
    `,

    'Fim de jogo': `
      O jogo termina quando todas as cartas de desafio tiverem sido disputadas.
      Vence quem acumulou mais cartas. Em caso de empate, pode-se compartilhar a vitória.
    `
  }),

  criarJogo('Ticket to Ride', 'ticket-to-ride', {
    Jogadores: '2 a 4',
    Tempo: '~10 a 15 min',

    Descrição: `Ticket to Ride: San Francisco é um jogo de estratégia em que os participantes precisam construir rotas de transporte para conectar diferentes pontos turísticos da cidade. Durante a partida, coletam cartas de transporte e utilizam seus recursos para controlar trajetos e completar bilhetes de destino. O objetivo é conquistar a maior quantidade de pontos por meio das rotas construídas, dos destinos conectados e das fichas de turismo.`,

    Preparação: `
      Revele 5 cartas de transporte.
      Cada jogador recebe 2 cartas de transportes.
      Cada jogador recebe 2 bilhetes de destino e deve manter pelo menos 1.
      (Se houver) Empilhe as fichas de turismo nos pontos vermelhos, o penúltimo e o último jogador escolhem dois locais adicionais para receber essas fichas.
      A quantidade de fichas varia de acordo com a quantidade de jogadores.
      4 jogadores: 3 fichas.
      3 jogadores: 2 fichas.
    `,

    Turno: `
      Ações possíveis:
      Comprar 2 cartas de transporte, se escolher a coringa, a carta colorida, revelada compre apenas uma, você também pode comprar as cartas não reveladas.
      Ao comprar uma carta de transporte revele a próxima imediatamente, caso uma terceira carta coringa seja revelada descarte todas as cartas e substitua por 5 novas.
      Comprar 2 bilhetes de destino e ficar com pelo menos 1.
      Controlar uma rota se desfazendo das cartas de transporte de acordo com a cor da rota, posicione seus trens na rota a ser controlada, avance na pontuação de acordo com o tamanho da rota.
      Você não pode controlar mais de uma rota por turno.
      Uma rota só pode ser controlada por inteiro.
      As rotas cinza podem ser controladas com quaisquer cartas da mesma cor.
      Rotas que possuem um ícone de balsa devem obrigatoriamente ser preenchidas por uma carta de balsa.
    `,

    Pontuação: `
      Revele os bilhetes de destino, os completos contam como pontuação positiva e os incompletos como pontuação negativa.
      (Se houver) Pontue o conjunto de fichas de turista, conforme indicado no tabuleiro.
    `,

    'Fim de jogo': `Quando um dos jogadores ficar com 2 trens ou menos ao fim do seu turno, cada jogador jogará mais um turno e o jogo se encerra.`
  }),

  criarJogo('Trio', 'trio', {
    Jogadores: '3 a 6',
    Tempo: '~15 min',

    Descrição: `Jogo de memória e dedução em que os participantes tentam encontrar grupos de três cartas com o mesmo número. As cartas podem estar viradas para baixo no centro da mesa ou escondidas nas mãos dos jogadores.`,

    Preparação: `
      Embaralhe as 36 cartas numeradas.
      Para três jogadores, distribua nove cartas a cada um e deixe nove no centro; para quatro, distribua sete e deixe oito; para cinco, distribua seis e deixe seis; para seis, distribua cinco e deixe seis.
      Posicione as cartas do centro viradas para baixo. Cada jogador organiza sua mão em ordem crescente, sem mostrá-la aos demais.
      Escolha o modo simples ou o modo avançado.
    `,

    Turno: `
      O jogador da vez revela uma carta do centro ou pede para alguém (inclusive ele mesmo) mostrar a carta de menor ou de maior valor de sua mão.
      Se as duas primeiras cartas reveladas tiverem números diferentes, a vez termina imediatamente e as cartas voltam para seus lugares.
      Se forem iguais, o jogador pode revelar uma terceira carta.
      Quando as três cartas possuírem o mesmo número, o participante conquista o trio e deixa as cartas à sua frente, viradas para cima.
      Se a terceira carta for diferente, as cartas reveladas retornam às posições de origem. O próximo jogador inicia sua vez.
    `,

    Pontuação: `
      A disputa é definida pelos trios conquistados, sem necessidade de somar pontos convencionais.
      No modo simples, ganha quem conquistar três trios quaisquer ou o trio de número 7.
      No modo avançado, ganha quem conquistar dois trios conectados, conforme os números indicados nas cartas, ou o trio de número 7.
    `,

    'Fim de jogo': `A partida acaba assim que alguém cumprir uma das condições de vitória do modo escolhido.`
  })
]