export async function buscarCEP(cep) {
  const cepLimpo = cep.replace(/\D/g, "");

  if (!/^\d{8}$/.test(cepLimpo)) {
    throw new Error("CEP inválido.");
  }

  const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
  const dados = await resposta.json();

  if (dados.erro) {
    throw new Error("CEP não encontrado.");
  }

  return dados;
}