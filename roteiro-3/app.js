$(document).ready(function () {

  const CUPONS = ['IFSC10', 'EXPRESS15', 'DOBRADINHA', 'FRETEZERO'];
  let cupomAplicado = '';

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

    let desconto = 0;
    if (cupomAplicado === 'IFSC10') {
      desconto = subtotal * 0.10;
    } else if (cupomAplicado === 'EXPRESS15' && subtotal >= 50) {
      desconto = subtotal * 0.15;
    } else if (cupomAplicado === 'DOBRADINHA' && qtd >= 2) {
      desconto = subtotal * 0.20;
    } else if (cupomAplicado === 'FRETEZERO') {
      desconto = taxaEntrega;
    }
    desconto = Math.round(desconto * 100) / 100;

    const totalGeral = subtotal + taxaEntrega - desconto;

    $('#subtotal').text(formatarMoeda(subtotal));
    $('#taxa-entrega').text(formatarMoeda(taxaEntrega));
    $('#total-geral').text(formatarMoeda(totalGeral));
    $('#total-mini').text(formatarMoeda(totalGeral));
    $('#desconto').text('- ' + formatarMoeda(desconto));

    if (precoLanche === 0) {
      $('#nome-lanche').text('Nenhum lanche escolhido');
    } else {
      $('#nome-lanche').text(qtd + '× ' + $('#select-lanche option:selected').text());
    }

    if (cupomAplicado !== '') {
      if (desconto > 0) {
        $('#msg-cupom').text('Cupom ' + cupomAplicado + ' aplicado!')
          .removeClass('text-danger').addClass('text-success');
      } else {
        $('#msg-cupom').text('O cupom ' + cupomAplicado + ' não vale para este pedido. Veja a regra na lista.')
          .removeClass('text-success').addClass('text-danger');
      }
    }
  }

  $('#select-lanche, #select-entrega, .check-adicional').on('change', calcularTotal);
  $('#input-qtd').on('input change', calcularTotal);

  $('#btn-mais').on('click', function () {
    $('#input-qtd').val(lerQuantidade() + 1);
    calcularTotal();
  });
  $('#btn-menos').on('click', function () {
    $('#input-qtd').val(Math.max(1, lerQuantidade() - 1));
    calcularTotal();
  });

  $('#btn-cupom').on('click', function () {
    const codigo = $('#input-cupom').val().trim().toUpperCase();

    if (CUPONS.includes(codigo)) {
      cupomAplicado = codigo;
    } else {
      cupomAplicado = '';
      $('#msg-cupom').text('Cupom inválido.').removeClass('text-success').addClass('text-danger');
    }
    calcularTotal();
  });

  $('.btn-cupom-chip').on('click', function () {
    $('#input-cupom').val($(this).attr('data-codigo'));
    $('#btn-cupom').trigger('click');
  });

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
      adicionais: adicionais,
      cupom: cupomAplicado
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

    if (CUPONS.includes(pedido.cupom)) {
      cupomAplicado = pedido.cupom;
      $('#input-cupom').val(pedido.cupom);
    }
  }

  calcularTotal();

});
