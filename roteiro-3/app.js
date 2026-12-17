$(document).ready(function () {

  function formatarMoeda(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',');
  }

  function lerQuantidade() {
    let qtd = parseInt($('#input-qtd').val()) || 1;
    if (qtd < 1) qtd = 1;
    return qtd;
  }

  function calcularTotal() {
    const precoLanche = parseFloat($('#select-lanche').val()) || 0;

    let somaAdicionais = 0;
    $('.check-adicional:checked').each(function () {
      somaAdicionais += parseFloat($(this).val()) || 0;
    });

    const qtd = lerQuantidade();
    const taxaEntrega = parseFloat($('#select-entrega').val()) || 0;
    const subtotal = (precoLanche + somaAdicionais) * qtd;
    const totalGeral = subtotal + taxaEntrega;

    $('#subtotal').text(formatarMoeda(subtotal));
    $('#taxa-entrega').text(formatarMoeda(taxaEntrega));
    $('#total-geral').text(formatarMoeda(totalGeral));
    $('#total-mini').text(formatarMoeda(totalGeral));

    if (precoLanche === 0) {
      $('#nome-lanche').text('Nenhum lanche escolhido');
    } else {
      $('#nome-lanche').text(qtd + '× ' + $('#select-lanche option:selected').text());
    }
  }

  $('#select-lanche, #select-entrega, .check-adicional').on('change', calcularTotal);
  $('#input-qtd').on('input change', calcularTotal);

  calcularTotal();

});
