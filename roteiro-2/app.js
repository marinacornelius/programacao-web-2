$(document).ready(function () {

  function mostrarMensagem(html, tipo) {
    const $caixa = $('#caixa-mensagem');

    $caixa.html(html);
    $caixa
      .removeClass('d-none alert-info alert-success alert-danger')
      .addClass(tipo === 'erro' ? 'alert-danger' : 'alert-success');
    $caixa.fadeOut(150).fadeIn(150).fadeOut(150).fadeIn(150);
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
  });

});
