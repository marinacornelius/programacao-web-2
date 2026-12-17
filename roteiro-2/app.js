$(document).ready(function () {

  const CHAVE_STORAGE = 'lista_clientes';
  let clientes = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];


  function adicionarLinha(cliente) {
    const linha = `
      <tr data-id="${cliente.id}">
        <td>${cliente.nome}</td>
        <td>${cliente.email}</td>
        <td>
          <button type="button" class="btn btn-sm btn-outline-danger btn-remover">
            <i class="bi bi-trash"></i> Remover
          </button>
        </td>
      </tr>`;
    $('#tabela-corpo').append(linha);
  }

  function salvarStorage() {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(clientes));
  }

  // monta a tabela com o que estava salvo
  clientes.forEach(adicionarLinha);

  function mostrarMensagem(html, tipo) {
    const $caixa = $('#caixa-mensagem');

    $caixa.html(html);
    $caixa
      .removeClass('d-none alert-info alert-success alert-danger')
      .addClass(tipo === 'erro' ? 'alert-danger' : 'alert-success');
    $caixa.hide().slideDown(400);
    $caixa.fadeOut(150).fadeIn(150).fadeOut(150).fadeIn(150);
    $caixa.css({
      'border': '2px solid ' + (tipo === 'erro' ? '#dc3545' : '#198754'),
      'font-weight': 'bold'
    });
  }

  $('#form-cadastro').on('submit', function (e) {
    e.preventDefault();

    const nome = $('#input-nome').val().trim();
    const email = $('#input-email').val().trim();

    if (nome === '' || email === '') {
      mostrarMensagem('Preencha o <strong>nome</strong> e o <strong>e-mail</strong>.', 'erro');
      return;
    }

    const cliente = { id: Date.now(), nome: nome, email: email };
    clientes.push(cliente);
    adicionarLinha(cliente);
    salvarStorage();

    mostrarMensagem('Cliente <strong>' + nome + '</strong> (' + email + ') salvo com sucesso!', 'sucesso');

    // pinta o formulário de verde por um instante
    $('#form-cadastro').css('background-color', '#d1e7dd');
    setTimeout(function () {
      $('#form-cadastro').css('background-color', '');
    }, 1200);

    $('#form-cadastro')[0].reset();
    $('#input-nome').trigger('focus');
    $('#filtro-nome').trigger('input');
  });

  // delegação, porque as linhas são criadas depois
  $('#tabela-corpo').on('click', '.btn-remover', function () {
    const $linha = $(this).closest('tr');
    const id = Number($linha.data('id'));

    clientes = clientes.filter(function (c) { return c.id !== id; });
    salvarStorage();

    $linha.fadeOut(300, function () {
      $(this).remove();
    });
  });

  $('#btn-toggle-ajuda').on('click', function () {
    $('#painel-ajuda').slideToggle(300);
  });

  $('#filtro-nome').on('input', function () {
    const termo = $(this).val().toLowerCase().trim();

    $('#tabela-corpo tr').each(function () {
      const nome = $(this).find('td:first').text().toLowerCase();
      $(this).toggle(nome.indexOf(termo) !== -1);
    });
  });

});
