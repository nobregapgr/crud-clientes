
# Gestão de Clientes

Sistema web para cadastro, consulta, edição e exclusão de clientes, desenvolvido com React, Python e MySQL.

## Sobre o projeto

O Gestão de Clientes é uma aplicação CRUD (Create, Read, Update e Delete) desenvolvida para praticar e aplicar conhecimentos de desenvolvimento web, integração entre frontend e backend, APIs REST e banco de dados relacional.

## Funcionalidades

- Cadastro de clientes.
- Listagem de clientes cadastrados.
- Pesquisa de clientes.
- Ordenação dos resultados.
- Paginação da tabela.
- Edição de clientes.
- Exclusão de clientes com confirmação.
- Validação dos dados.
- Feedback visual de sucesso e erro.

## Tecnologias utilizadas

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic

### Banco de dados
- MySQL

## Estrutura do projeto

```text
PROJETO CRUD/
├── backend/
├── frontend/
├── .gitignore
└── README.md
```


## Como executar o projeto

### Pré-requisitos

- Python instalado.
- Node.js e npm instalados.
- MySQL instalado e em execução.
- Git instalado.

### 1. Clonar o repositório

```bash
git clone URL_DO_SEU_REPOSITORIO
cd "PROJETO CRUD"
```

### 2. Configurar o backend

Crie o ambiente virtual na raiz do projeto:

```bash
python -m venv venv
```

Ative o ambiente virtual no Windows:

```powershell
.\venv\Scripts\Activate
```

Instale as dependências:

```bash
pip install -r backend/requirements.txt
```

Configure o arquivo `backend/.env` com os dados de conexão do MySQL.

Entre na pasta do backend:

```bash
cd backend
```

Inicie o servidor:

```bash
uvicorn main:app --reload
```

### 3. Configurar o frontend

Abra outro terminal na pasta principal do projeto:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie a aplicação:

```bash
npm run dev
```

### 4. Acessar o sistema

- Frontend: http://127.0.0.1:5173/
- Documentação da API: http://127.0.0.1:8000/docs
