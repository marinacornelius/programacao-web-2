async function cadastrarNovoServico(
  evento,
  formCadastro,
  campoNome,
  campoPreco,
  campoCategoria,
  feedbackPost
) {
  evento.preventDefault();

  const dadosParaEnvio = {
    nome: campoNome.value.trim(),
    preco: parseFloat(campoPreco.value),
    categoria: campoCategoria.value
  };

  try {
    const resposta = await fetch(
      'http://127.0.0.1:5000/api/cadastrar',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosParaEnvio)
      }
    );

    // validação explícita de status
    if (resposta.ok === false) {
      throw new Error('Erro no servidor: ' + resposta.status);
    }

    const dadosResposta = await resposta.json();

    feedbackPost.className = 'alert alert-success mb-0';
    feedbackPost.classList.remove('d-none');
    feedbackPost.innerHTML =
      '<strong>' + dadosResposta.mensagem + '</strong><br>' +
      '<small>ID gerado: #' + dadosResposta.registro.id +
      ' | Categoria: ' + dadosResposta.registro.categoria +
      ' | Total: ' + dadosResposta.total + '</small>';

    formCadastro.reset();

  } catch (erro) {
    feedbackPost.className = 'alert alert-danger mb-0';
    feedbackPost.classList.remove('d-none');
    feedbackPost.innerHTML =
      '<strong>Falha ao enviar:</strong> ' + erro.message;
  }
}

// controle seguro de carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
  const formCadastro = document.getElementById('formCadastro');
  const campoNome = document.getElementById('campoNome');
  const campoPreco = document.getElementById('campoPreco');
  const campoCategoria = document.getElementById('campoCategoria');
  const feedbackPost = document.getElementById('feedbackPost');

  formCadastro.addEventListener('submit', (evento) => {
    cadastrarNovoServico(
      evento,
      formCadastro,
      campoNome,
      campoPreco,
      campoCategoria,
      feedbackPost
    );
  });
});
