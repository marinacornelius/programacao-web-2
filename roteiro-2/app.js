$(document).ready(function () {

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

    mostrarMensagem('Cliente <strong>' + nome + '</strong> (' + email + ') salvo com sucesso!', 'sucesso');

    // pinta o formulário de verde por um instante
    $('#form-cadastro').css('background-color', '#d1e7dd');
    setTimeout(function () {
      $('#form-cadastro').css('background-color', '');
    }, 1200);
  });

  $('#btn-toggle-ajuda').on('click', function () {
    $('#painel-ajuda').slideToggle(300);
  });

});
