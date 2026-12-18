const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const jogadores = [
  { nome: "Faust", pontuacao: 2500 },
];

function perguntar(texto) {
  return new Promise((resolve) => {
    rl.question(texto, (resposta) => resolve(resposta));
  });
}

function cadastrarJogador(nome, pontuacao) {
  const nomeLimpo = nome.trim();
  const pontosLimpos = Number(pontuacao);

  jogadores.push({
    nome: nomeLimpo,
    pontuacao: pontosLimpos,
  });
  console.log(`\nSUCESSO! Jogador "${nomeLimpo}" cadastrado com ${pontosLimpos} pontos!`);
}

function listarJogadores() {
  console.log("\n--- LISTA DE JOGADORES ---");
  if (jogadores.length === 0) {
    console.log("Nenhum jogador cadastrado ainda.");
    return;
  }

  for (let i = 0; i < jogadores.length; i++) {
    console.log(`${i + 1}. ${jogadores[i].nome} — ${jogadores[i].pontuacao} pontos`);
  }
}

function buscarJogador(nomeBusca) {
  const termo = nomeBusca.trim().toLowerCase();
  for (let i = 0; i < jogadores.length; i++) {
    if (jogadores[i].nome.toLowerCase() === termo) {
      console.log(`\nEncontrado: ${jogadores[i].nome} (${jogadores[i].pontuacao} pontos)`);
      return;
    }
  }
  console.log(`\nJogador "${nomeBusca.trim()}" não encontrado.`);
}

async function atualizarPontuacao() {
  console.log("\n--- ATUALIZAÇÃO DE RANKING ---\n");

  const nomeBusca = (await perguntar("Qual o nome do jogador que você quer atualizar? ")).trim();
  let encontrou = false;

  for (let i = 0; i < jogadores.length; i++) {
    const jogadorAtual = jogadores[i];

    if (jogadorAtual.nome.toLowerCase() === nomeBusca.toLowerCase()) {
      const respostaPontos = await perguntar("Quantos pontos ele ganhou? ");
      const pontosNovos = Number(respostaPontos);

      if (respostaPontos.trim() === "" || Number.isNaN(pontosNovos)) {
        console.log("\nERRO! Digite um número válido para os pontos.");
        return;
      }

      jogadorAtual.pontuacao += pontosNovos;
      console.log(
        `\nSUCESSO! A pontuação de ${jogadorAtual.nome} subiu para ${jogadorAtual.pontuacao} pontos!`
      );

      encontrou = true;
      break;
    }
  }

  if (!encontrou) {
    console.log(`\nERRO! Jogador "${nomeBusca}" não encontrado.`);
  }
}

function exibirMenu() {
  console.log("\n=== GAMERTEAM MANAGER ===");
  console.log("1 - Cadastrar jogador");
  console.log("2 - Listar jogadores");
  console.log("3 - Buscar jogador");
  console.log("4 - Atualizar Pontos");
  console.log("5 - Sair");
}

async function iniciarSistema() {
  let executando = true;

  while (executando) {
    exibirMenu();
    const opcao = (await perguntar("\nEscolha uma opção do menu: ")).trim();

    switch (opcao) {
      case "1": {
        const nome = await perguntar("Nome do jogador: ");
        const respostaPontos = (await perguntar("Pontuação inicial: ")).trim();
        const pontos = Number(respostaPontos);

        if (nome.trim() === "" || respostaPontos === "" || Number.isNaN(pontos)) {
          console.log("\nERRO! Informe um nome válido e uma pontuação numérica.");
        } else {
          cadastrarJogador(nome, pontos);
        }
        break;
      }
      case "2":
        listarJogadores();
        break;
      case "3": {
        const nomeBusca = await perguntar("Digite o nome do jogador para buscar: ");
        buscarJogador(nomeBusca);
        break;
      }
      case "4":
        await atualizarPontuacao();
        break;
      case "5":
        executando = false;
        console.log("\nSaindo do GamerTeam Manager. Até a próxima partida!");
        break;
      default:
        console.log("\nOpção inválida! Escolha entre 1 e 5.");
        break;
    }
  }

  rl.close();
}

iniciarSistema();