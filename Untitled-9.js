import readline from "readline";
import ProdutoFisico from "./models/ProdutoFisico.js";
import ProdutoDigital from "./models/ProdutoDigital.js";
import Pedido from "./models/Pedido.js";
import { lerJSON, salvarJSON } from "./services/fileService.js";
import { buscarCEP } from "./services/cepService.js";

const produtosPath = "./data/produtos.json";
const pedidosPath = "./data/pedidos.json";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(texto) {
  return new Promise((resolve) => {
    rl.question(texto, resolve);
  });
}

async function cadastrarProduto() {
  try {
    const tipo = await perguntar("Tipo do produto (fisico/digital): ");
    const nome = await perguntar("Nome: ");
    const preco = Number(await perguntar("Preço: "));
    const quantidade = Number(await perguntar("Quantidade: "));

    const produtos = await lerJSON(produtosPath);
    const id = produtos.length + 1;

    let produto;

    if (tipo.toLowerCase() === "fisico") {
      const peso = Number(await perguntar("Peso (kg): "));
      produto = new ProdutoFisico(id, nome, preco, quantidade, peso);
    } else {
      const formato = await perguntar("Formato do arquivo: ");
      produto = new ProdutoDigital(id, nome, preco, quantidade, formato);
    }

    produto.validar();

    produtos.push(produto);
    await salvarJSON(produtosPath, produtos);

    console.log("Produto cadastrado com sucesso.");
    console.log(produto.exibirDetalhes());
  } catch (erro) {
    console.log("Erro:", erro.message);
  } finally {
    rl.close();
  }
}

async function listarProdutos() {
  const produtos = await lerJSON(produtosPath);

  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
  } else {
    produtos.forEach((produto) => {
      console.log(produto);
    });
  }

  rl.close();
}

async function calcularMediaPrecos() {
  const produtos = await lerJSON(produtosPath);

  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
    rl.close();
    return;
  }

  const soma = produtos.reduce((acc, produto) => acc + produto.preco, 0);
  const media = soma / produtos.length;

  console.log(`Média de preços: R$ ${media.toFixed(2)}`);
  rl.close();
}

async function cadastrarPedido() {
  try {
    const cliente = await perguntar("Nome do cliente: ");
    const cep = await perguntar("CEP: ");

    const endereco = await buscarCEP(cep);
    console.log("Endereço encontrado:", endereco.logradouro, "-", endereco.localidade);

    const produtos = await lerJSON(produtosPath);

    if (produtos.length === 0) {
      console.log("Não há produtos cadastrados.");
      rl.close();
      return;
    }

    console.log("Produtos disponíveis:");
    produtos.forEach((p) => {
      console.log(`${p.id} - ${p.nome} - R$ ${p.preco}`);
    });

    const idProduto = Number(await perguntar("Digite o ID do produto: "));
    const quantidade = Number(await perguntar("Quantidade do pedido: "));

    const produtoEscolhido = produtos.find((p) => p.id === idProduto);

    if (!produtoEscolhido) {
      throw new Error("Produto não encontrado.");
    }

    const pedido = new Pedido(Date.now(), cliente, cep, [
      {
        id: produtoEscolhido.id,
        nome: produtoEscolhido.nome,
        preco: produtoEscolhido.preco,
        quantidade
      }
    ]);

    pedido.validarCEP();

    const pedidos = await lerJSON(pedidosPath);
    pedidos.push({
      ...pedido,
      total: pedido.calcularTotal(),
      endereco
    });

    await salvarJSON(pedidosPath, pedidos);

    console.log(`Pedido salvo com sucesso. Total: R$ ${pedido.calcularTotal().toFixed(2)}`);
  } catch (erro) {
    console.log("Erro:", erro.message);
  } finally {
    rl.close();
  }
}

const comando = process.argv[2];

switch (comando) {
  case "cadastrar":
    cadastrarProduto();
    break;
  case "listar":
    listarProdutos();
    break;
  case "media":
    calcularMediaPrecos();
    break;
  case "pedido":
    cadastrarPedido();
    break;
  default:
    console.log("Comandos disponíveis:");
    console.log("npm run cadastrar");
    console.log("npm run listar");
    console.log("npm run media");
    console.log("npm run pedido");
    rl.close();
}