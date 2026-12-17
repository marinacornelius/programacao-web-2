# Roteiro 6 - Flask e MariaDB

Duas partes usando o MariaDB do XAMPP:

- **Parte 1:** CRUD de categorias de serviços (API Flask + página com fetch)
- **Parte 2:** a Vitrine do roteiro 5, agora gravando os serviços no MariaDB

```
roteiro-6/
├── sql/        # banco e usuário, tabela categorias e tabela servicos
├── parte-1/    # backend/ e frontend/
├── parte-2/    # backend/ e frontend/
└── evidencias/ # capturas de tela dos testes
```

## Como rodar

1. Ligue o MySQL (e o Apache, se quiser usar o phpMyAdmin) no painel do XAMPP.
2. No phpMyAdmin, execute `sql/00-preparar-banco.sql`, depois `01-categorias.sql` e `02-servicos.sql`.
3. Na pasta `backend` da parte que quiser testar:

```bash
python -m venv venv
venv\Scripts\Activate.ps1      # Windows
pip install -r requirements.txt
copy .env.example .env
python app.py
```

4. Abra o `frontend/index.html` com o Live Server na porta 5500 (o CORS só aceita essa porta).

As duas partes usam a porta 5000, então rode uma de cada vez. O `.env` não vai para o repositório; a senha do `.env.example` é só a do banco local. Esse roteiro não funciona pelo GitHub Pages, porque precisa do Flask e do MariaDB rodando no computador.

## O que mudou entre SQLite e MariaDB?

O SQLite é um banco em um único arquivo, aberto direto pelo processo do Flask. O MariaDB é um servidor separado: o backend se conecta por rede (porta 3306), com usuário, senha e permissões guardados no `.env`, e os dados ficam no servidor. No código mudaram o driver (`sqlite3` para `PyMySQL`), o marcador dos parâmetros (`?` para `%s`), os tipos das colunas (como `DECIMAL` para o preço) e a criação das tabelas, que agora é feita por scripts SQL. O frontend continua chamando as mesmas rotas porque conversa só com a API, por HTTP e JSON, e não conhece o banco: trocar a persistência é uma mudança interna do backend. O que mudou no frontend foi o comportamento em caso de falha: a Vitrine deixou de gravar no `localStorage` e passa a mostrar o erro.

## Evidências

Capturas da execução local (XAMPP), em 14/12/2026. Os dados são fictícios, criados para o teste. Nas telas do phpMyAdmin, a barra lateral foi recortada.

### Parte 1: categorias

**C (cadastro)**

![Parte 1: cadastro de categorias](evidencias/parte1-C-cadastro.jpg)

**R (consulta)**

![Parte 1: consulta das categorias](evidencias/parte1-R-consulta.jpg)

**U (edição)**

![Parte 1: edição de categoria](evidencias/parte1-U-edicao.jpg)

**D (exclusão)**

![Parte 1: exclusão de categoria](evidencias/parte1-D-exclusao.jpg)

**Persistência depois de reiniciar a API**

![Parte 1: lista após reiniciar a API](evidencias/parte1-persistencia-apos-reiniciar.jpg)

**SELECT no phpMyAdmin depois de reiniciar a API**

![Parte 1: SELECT em categorias](evidencias/parte1-select-phpmyadmin.jpg)

### Parte 2: Vitrine Comunitária

**C (cadastro)**

![Parte 2: cadastro de serviço](evidencias/parte2-C-cadastro.jpg)

**R (consulta)**

![Parte 2: consulta dos serviços](evidencias/parte2-R-consulta.jpg)

**U (edição do preço para R$ 42,00)**

![Parte 2: edição de serviço](evidencias/parte2-U-edicao.jpg)

**D (exclusão)**

![Parte 2: exclusão de serviço](evidencias/parte2-D-exclusao.jpg)

**SELECT no phpMyAdmin**

![Parte 2: SELECT em servicos](evidencias/parte2-select-phpmyadmin.jpg)

**Falha controlada (MariaDB desligado)**

![Parte 2: erro no modal com o banco desligado](evidencias/parte2-falha-banco-desligado.jpg)

**Depois de religar o banco e salvar de novo**

![Parte 2: SELECT após religar o MariaDB](evidencias/parte2-select-apos-religar.jpg)

## Evidências

Prints da execução no meu computador, com dados de teste.

### Parte 1

| Cadastro | Consulta |
|---|---|
| ![cadastro](evidencias/parte1-C-cadastro.jpg) | ![consulta](evidencias/parte1-R-consulta.jpg) |
| **Edição** | **Exclusão** |
| ![edição](evidencias/parte1-U-edicao.jpg) | ![exclusão](evidencias/parte1-D-exclusao.jpg) |
| **Depois de reiniciar a API** | **SELECT no phpMyAdmin** |
| ![persistência](evidencias/parte1-persistencia-apos-reiniciar.jpg) | ![select](evidencias/parte1-select-phpmyadmin.jpg) |

### Parte 2

| Cadastro | Consulta |
|---|---|
| ![cadastro](evidencias/parte2-C-cadastro.jpg) | ![consulta](evidencias/parte2-R-consulta.jpg) |
| **Edição (preço para R$ 42,00)** | **Exclusão** |
| ![edição](evidencias/parte2-U-edicao.jpg) | ![exclusão](evidencias/parte2-D-exclusao.jpg) |
| **SELECT no phpMyAdmin** | **Banco desligado: erro dentro do modal** |
| ![select](evidencias/parte2-select-phpmyadmin.jpg) | ![falha](evidencias/parte2-falha-banco-desligado.jpg) |

Depois do erro, liguei o MySQL de novo e salvei o registro, que apareceu no banco:

![select depois de religar](evidencias/parte2-select-apos-religar.jpg)
