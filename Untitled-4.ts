import Produto from "./Produto.js";

export default class ProdutoFisico extends Produto {
  constructor(id, nome, preco, quantidade, peso) {
    super(id, nome, preco, quantidade);
    this.peso = peso;
  }

  exibirDetalhes() {
    return `${super.exibirDetalhes()} | Peso: ${this.peso}kg`;
  }
}