# Sistema de Gestão de Vendas – Parte 2

## Descrição
Este projeto é a evolução do sistema desenvolvido na Atividade 1. Nesta nova versão, foram adicionados recursos de back-end com Node.js, Programação Orientada a Objetos (POO), manipulação de arquivos JSON e operações assíncronas com Promises/Async Await.

## Funcionalidades
- Cadastro de produtos via terminal
- Listagem de produtos cadastrados
- Cálculo da média de preços
- Cadastro de pedidos
- Validação de dados
- Consulta de CEP via API ViaCEP
- Armazenamento de produtos e pedidos em arquivos JSON

## Tecnologias utilizadas
- HTML
- CSS
- JavaScript
- Node.js
- JSON
- API ViaCEP

## Conceitos aplicados
### Programação Orientada a Objetos
- Classe Produto
- Herança com ProdutoFisico e ProdutoDigital
- Polimorfismo no método de exibição de detalhes

### Programação Assíncrona
- Uso de async/await
- Manipulação de arquivos com fs/promises
- Consumo de API externa

## Como executar
### 1. Instalar dependências
```bash
cd backend
npm install