let biblioteca = JSON.parse(localStorage.getItem("biblioteca")) || [];

// Funções utilitárias
function salvarBiblioteca() {
  localStorage.setItem("biblioteca", JSON.stringify(biblioteca));
}

function mostrarFormulario() {
  document.getElementById("formulario").classList.remove("oculto");
}

function fecharFormulario() {
  document.getElementById("formulario").classList.add("oculto");
}

function cadastrarLivro(event) {
  event.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;
  const ano = document.getElementById("ano").value;
  const quantidade = Number(document.getElementById("quantidade").value);

  const livro = { titulo, autor, ano, quantidade };
  biblioteca.push(livro);

  salvarBiblioteca();
  fecharFormulario();
  listarLivros();
}

function listarLivros() {
  const saida = document.getElementById("saida");
  if (biblioteca.length === 0) {
    saida.innerHTML = "<p>Nenhum livro cadastrado!</p>";
    return;
  }

  saida.innerHTML = "<h2>📖 Lista de Livros</h2>";
  biblioteca.forEach((livro, index) => {
    saida.innerHTML += `
      <div class="livro">
        <p><strong>${livro.titulo}</strong> - ${livro.autor} (${livro.ano})</p>
        <p>Quantidade: ${livro.quantidade}</p>
        <button onclick="excluirLivro(${index})">Excluir</button>
      </div>
    `;
  });
}

function excluirLivro(index) {
  let removido = biblioteca.splice(index, 1)[0];
  salvarBiblioteca();
  listarLivros();
  alert(`Livro "${removido.titulo}" excluído com sucesso!`);
}

function gerarRelatorio() {
  const saida = document.getElementById("saida");
  if (biblioteca.length === 0) {
    saida.innerHTML = "<p>Nenhum livro para gerar relatório.</p>";
    return;
  }

  let total = 0;
  saida.innerHTML = "<h2>📊 Relatório Completo</h2>";
  biblioteca.forEach((livro, index) => {
    saida.innerHTML += `
      <p><strong>Livro ${index + 1}:</strong><br>
      Título: ${livro.titulo}<br>
      Autor: ${livro.autor}<br>
      Ano: ${livro.ano}<br>
      Quantidade: ${livro.quantidade}</p>
      <hr>
    `;
    total += livro.quantidade;
  });

  saida.innerHTML += `<h3>Total de livros: ${total}</h3>`;
}

function calcularTotal() {
  let total = biblioteca.reduce((acc, livro) => acc + livro.quantidade, 0);
  document.getElementById("saida").innerHTML = `<h3>📌 Total de livros cadastrados: ${total}</h3>`;
}
