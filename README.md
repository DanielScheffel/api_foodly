
# 🍔 Foodly — Plataforma de Delivery

O **Foodly** é uma aplicação web de delivery desenvolvida como projeto acadêmico, com o objetivo de conectar clientes e restaurantes em uma plataforma simples e intuitiva.

A aplicação permite que clientes encontrem restaurantes, visualizem cardápios, realizem pedidos e avaliem suas experiências. Os restaurantes podem gerenciar seus cardápios e acompanhar os pedidos recebidos, enquanto o administrador gerencia as categorias da plataforma.

## 🚀 Funcionalidades

### 👤 Clientes
- Cadastro e login de usuários.
- Visualização de restaurantes disponíveis.
- Pesquisa e filtragem por categorias.
- Visualização de detalhes dos restaurantes.
- Consulta aos cardápios.
- Realização de pedidos.
- Histórico de pedidos.
- Avaliação de restaurantes.

### 🏪 Restaurantes
- Cadastro e login de restaurantes.
- Painel de gerenciamento.
- Cadastro, edição e exclusão de produtos.
- Gerenciamento de pedidos recebidos.
- Atualização do status dos pedidos.

### 🔐 Administrador
- Login administrativo.
- Painel de administração.
- Cadastro, edição e exclusão de categorias.
- Gerenciamento de categorias de restaurantes e alimentos.

## 🛠️ Tecnologias utilizadas

### Frontend
- React
- JavaScript
- Vite
- Axios
- React Router DOM
- CSS

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt

## 📁 Estrutura do projeto

```text
Foodly/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── tests/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## ⚙️ Como executar o projeto

### 1. Pré-requisitos

- Node.js
- npm
- MongoDB Atlas ou uma instância MongoDB acessível.

### 2. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 3. Configurar o backend

Entre na pasta:

```bash
cd backend
npm install
```

Crie um arquivo `.env` dentro da pasta do backend:

```env
PORT=3000
MONGO_URI=sua_uri_do_mongodb
JWT_SECRET=sua_chave_secreta
```

Inicie o servidor utilizando o comando definido no `package.json` do backend.

### 4. Configurar o frontend

Em outro terminal, entre na pasta:

```bash
cd frontend
npm install
```

Crie o arquivo `.env` dentro da pasta do frontend:

```env
VITE_API_URL=http://localhost:3000
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse o endereço disponibilizado pelo Vite no terminal.

## 🔒 Segurança

- As senhas dos usuários são armazenadas com hash utilizando Bcrypt.
- A autenticação utiliza JSON Web Token (JWT).
- Rotas protegidas possuem controle de acesso.
- As variáveis de ambiente são utilizadas para armazenar informações sensíveis.

**Importante:** nunca compartilhe arquivos `.env` ou credenciais do banco de dados no repositório público.

## 🎓 Sobre o projeto

O Foodly foi desenvolvido como projeto acadêmico, colocando em prática conhecimentos de desenvolvimento frontend, backend, integração com banco de dados, autenticação e consumo de APIs.

---

**Foodly — Seu pedido, do seu jeito! 🍔**
