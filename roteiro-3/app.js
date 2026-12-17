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

  $('#btn-finalizar').on('click', function () {
    if ((parseFloat($('#select-lanche').val()) || 0) === 0) {
      alert('Escolha um lanche antes de finalizar!');
      return;
    }

    let adicionais = [];
    $('.check-adicional:checked').each(function () {
      adicionais.push(this.id);
    });

    const pedido = {
      lanche: $('#select-lanche').val(),
      qtd: lerQuantidade(),
      entrega: $('#select-entrega').val(),
      adicionais: adicionais
    };
    localStorage.setItem('rascunho_pedido', JSON.stringify(pedido));
    alert('Pedido salvo no navegador!');
  });

  // restaura o rascunho ao abrir a página
  const salvo = localStorage.getItem('rascunho_pedido');
  if (salvo) {
    let pedido = {};
    try { pedido = JSON.parse(salvo); } catch (e) { pedido = {}; }

    $('#select-lanche').val(pedido.lanche || '0');
    // rascunho antigo, de um lanche que não existe mais
    if ($('#select-lanche').val() === null) {
      $('#select-lanche').val('0');
    }

    $('#input-qtd').val(pedido.qtd);
    $('#select-entrega').val(pedido.entrega);

    (pedido.adicionais || []).forEach(function (id) {
      $('#' + id).prop('checked', true);
    });
  }

  calcularTotal();

});
