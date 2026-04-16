// Array de projetos (dados dinâmicos)
const projetos = [
  {
    nome: "Projeto 1",
    descricao: "Um site simples feito com HTML e CSS.",
    link: "#"
  },
  {
    nome: "Projeto 2",
    descricao: "Aplicação com JavaScript interativo.",
    link: "#"
  },
  {
    nome: "Projeto 3",
    descricao: "Projeto responsivo usando Flexbox.",
    link: "#"
  }
];

// Função para renderizar projetos
function renderizarProjetos() {
  const container = document.getElementById("lista-projetos");

  projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${projeto.nome}</h3>
      <p>${projeto.descricao}</p>
      <a href="${projeto.link}" target="_blank">Ver projeto</a>
    `;

    container.appendChild(card);
  });
}

// Executa ao carregar a página
document.addEventListener("DOMContentLoaded", renderizarProjetos);