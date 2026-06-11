# Atividade Prática: Cadastro e Autenticação

Projeto exemplo com backend em Node/Express + SQLite e frontend em React (Vite) usando React Hook Form.

## Estrutura
- `backend/` — API Express que usa SQLite para persistência
- `client/` — App React criado com Vite, usa `react-hook-form` e `axios`

## Requisitos
- Node.js 16+ and npm

## Instalação e execução

1. Backend

```bash
cd backend
npm install
npm start
```

O backend roda por padrão em `http://localhost:4000`.

2. Frontend

```bash
cd client
npm install
npm run dev
```

O frontend roda por padrão em `http://localhost:5173`.

## Endpoints
- `POST /api/register` — registra usuário. Body: `{ name, email, password, confirmPassword }`.
- `POST /api/login` — autentica usuário. Body: `{ email, password }`.

Mensagens de erro úteis são retornadas em JSON `{ error: 'mensagem' }`.
