import {
  obterServicos,
  salvarServico,
  atualizarServico,
  removerServico
} from './services/vitrineService.js';

import {
  renderizarCards,
  exibirToast
} from './views/vitrineView.js';

document.addEventListener('DOMContentLoaded', () => {
  // elementos do DOM
  const form = document.getElementById('formCadastro');
  const container = document.getElementById('vitrineContainer');
  const filtroCategoria = document.getElementById('filtroCategoria');
  const contadorEl = document.getElementById('totalServicosBadge');
  const modalEl = document.getElementById('modalCadastro');
  const servicoIdInput = document.getElementById('servicoId');
  const modalTitulo = document.getElementById('modalCadastroLabel');
  const btnSalvarTexto = document.getElementById('btnSalvarTexto');

  function atualizarInterface() {
    const todos = obterServicos();
    const categoriaSelecionada = filtroCategoria ? filtroCategoria.value : 'todas';

    const servicosFiltrados = categoriaSelecionada === 'todas'
      ? todos
      : todos.filter(s => s.categoria === categoriaSelecionada);

    renderizarCards(servicosFiltrados, container);

    if (contadorEl) {
      contadorEl.innerText = `${todos.length} Serviços Cadastrados`;
    }
  }

  // evento de filtragem por categoria
  if (filtroCategoria) {
    filtroCategoria.addEventListener('change', atualizarInterface);
  }

  // renderização inicial
  atualizarInterface();

  if (modalEl) {
    modalEl.addEventListener('show.bs.modal', (e) => {
      if (!servicoIdInput.value) {
        form.reset();
        form.classList.remove('was-validated');
        if (modalTitulo) {
          modalTitulo.innerHTML = '<i class="bi bi-shop text-success me-2"></i>Cadastrar Serviço na Vitrine';
        }
        if (btnSalvarTexto) {
          btnSalvarTexto.innerText = 'Salvar na Vitrine';
        }
      }
    });

    modalEl.addEventListener('hidden.bs.modal', () => {
      form.reset();
      servicoIdInput.value = '';
      form.classList.remove('was-validated');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // validação visual nativa do Bootstrap 5
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    const idAtual = servicoIdInput ? servicoIdInput.value : '';
    const getVal = (id) => document.getElementById(id).value.trim();

    const dados = {
      nome: getVal('nome'),
      categoria: document.getElementById('categoria').value,
      bairro: getVal('bairro'),
      precoBase: parseFloat(getVal('precoBase')) || 0,
      telefone: getVal('telefone'),
      descricao: getVal('descricao')
    };

    if (idAtual) {
      // operação update
      atualizarServico(idAtual, dados);
      exibirToast('Serviço atualizado com sucesso!', 'success');
    } else {
      // operação create
      salvarServico(dados);
      exibirToast('Empreendimento cadastrado na vitrine com sucesso!', 'success');
    }

    form.reset();
    servicoIdInput.value = '';
    form.classList.remove('was-validated');

    // fecha o modal programaticamente
    if (modalEl) {
      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.hide();
    }

    atualizarInterface();
  });

  container.addEventListener('click', (e) => {
    // operação update (Edição)
    const btnEditar = e.target.closest('.btn-editar');
    if (btnEditar) {
      const id = btnEditar.getAttribute('data-id');
      const item = obterServicos().find(s => s.id === id);

      if (item) {
        servicoIdInput.value = item.id;
        document.getElementById('nome').value = item.nome;
        document.getElementById('categoria').value = item.categoria;
        document.getElementById('bairro').value = item.bairro;
        document.getElementById('precoBase').value = item.precoBase;
        document.getElementById('telefone').value = item.telefone;
        document.getElementById('descricao').value = item.descricao;

        if (modalTitulo) {
          modalTitulo.innerHTML = '<i class="bi bi-pencil-square text-primary me-2"></i>Editar Serviço na Vitrine';
        }
        if (btnSalvarTexto) {
          btnSalvarTexto.innerText = 'Salvar Alterações';
        }

        const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();
      }
      return;
    }

    // operação delete (Exclusão)
    const btnExcluir = e.target.closest('.btn-excluir');
    if (btnExcluir) {
      const id = btnExcluir.getAttribute('data-id');
      if (confirm('Deseja realmente remover este serviço da vitrine comunitária?')) {
        removerServico(id);
        atualizarInterface();
        exibirToast('Serviço removido da vitrine.', 'warning');
      }
    }
  });
});
