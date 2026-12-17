$(document).ready(function () {

  function mostrarMensagem(html, tipo) {
    const $caixa = $('#caixa-mensagem');

    $caixa.html(html);
    $caixa.removeClass('d-none');
  }

  $('#form-cadastro').on('submit', function (e) {
    e.preventDefault();

    const nome = $('#input-nome').val().trim();
    const email = $('#input-email').val().trim();

    mostrarMensagem('Cliente <strong>' + nome + '</strong> (' + email + ') salvo com sucesso!', 'sucesso');
  });

});
