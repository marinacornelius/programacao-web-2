# Roteiro 5: Fetch, Flask e SQLite

A vitrine do roteiro 4 agora busca os dados numa API Flask com SQLite. Se a API estiver desligada, ela usa o `localStorage` e o selo do topo mostra "Modo Offline".

```
roteiro-5/
├── index.html, css/, js/
├── backend/          # app.py e requirements.txt
└── mini-exemplos/    # exemplos 1 a 4 e os desafios
```

## Rodando

```bash
cd roteiro-5/backend
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Depois abra `roteiro-5/index.html` com o Live Server. O `vitrine.db` é criado sozinho e não vai para o repositório.

Rotas: `GET /api/status`, `GET` e `POST /api/servicos`, `PUT` e `DELETE /api/servicos/<id>`.

Os `server.py` dos mini-exemplos usam a porta 5000, então rode um de cada vez. No GitHub Pages não tem API, então a página abre em modo offline: https://marinacornelius.github.io/programacao-web-2/roteiro-5/
