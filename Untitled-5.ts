import Produto from "./Produto.js";

export default class ProdutoDigital extends Produto {
  constructor(id, nome, preco, quantidade, formato) {
    super(id, nome, preco, quantidade);
    this.formato = formato;
  }

  exibirDetalhes() {
    return `${super.exibirDetalhes()} | Formato: ${this.formato}`;
  }
}