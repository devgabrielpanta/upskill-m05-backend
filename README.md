# 🧩 Backend — Mini ClickUp

- Autor - Gabriel: [@devgabrielpanta](https://www.github.com/devgabrielpanta)
- Repositorio ➡️ [Acessar repositorio](https://github.com/devgabrielpanta/upskill-m05-backend)

---

## 📋 Sobre o Projeto

Este é um **projeto acadêmico** desenvolvido com o objetivo de criar uma API simples que imita um serviço para uma plataforma de gestão de tarefas (inspirado em ferramentas como o ClickUp), como parte do **Módulo 05 - Backend: Node.js e APIs do programa UPSKILL**.

Esta **API RESTful foi construída utilizando Node.js e Express.js, operando com dados em memória**. O sistema permite a gestão do ciclo de vida de tarefas, incluindo a criação de utilizadores, atribuição de responsáveis, adição de comentários, categorização com tags e um sistema de notificações. O **foco principal** do desenvolvimento foi aplicar conceitos práticos de roteamento, arquitetura em camadas (Routes, Controllers e Services), middlewares e boas práticas de organização de código.

#### ⚠️ Disclaimer

Este repositório contém um projeto acadêmico desenvolvido para fins de avaliação. É importante salientar que as tecnologias utilizadas, a arquitetura do código e a lógica de negócio foram **estritamente determinadas pelos requisitos do professor e do enunciado**, não refletindo necessariamente as minhas escolhas técnicas num cenário de produção real (como, por exemplo, a adoção de JavaScript puro em vez de TypeScript).

Para a aprovação neste módulo, as seguintes premissas e restrições técnicas tiveram de ser obrigatoriamente seguidas:

- **Stack e Retorno:** Utilização exclusiva de Node.js com Express, com todas as respostas padronizadas em JSON.
- **Persistência Volátil:** Todos os dados devem ser mantidos em memória através de arrays, simulando o comportamento de uma base de dados, com IDs gerados automaticamente para todas as entidades.
- **Escopo Inflexível:** Entrega exata de todos os endpoints mencionados em aula e nos exercícios propostos.

---

## 📌 Premissas Adotadas

#### 📋 Tarefas:
- Campos obrigatórios: `title` e `category`.
- Só pode ser adicionada se houver um usuário como responsável.
- Não é marcada como completa ao ser adicionada (status padrão: pendente/`false`).
- Pode ser atribuída a um ou mais utilizadores além do responsável.
- Pode ser etiquetada com uma ou mais tags.

#### 👥 Utilizadores:
- Campos e validações padrão de usuário (nome, email, status ativo/inativo).

#### 🛠️ Ações do Utilizador:
- CRUD completo de itens listados (Criar, Atualizar, Remover e Listar todos, sem rotas de consulta individual por ID).
- CRUD assignments (usuários atribuídos a tarefas).
- CRUD comentários em texto na tarefa.
- CRUD tags (id/title/color).
- Atribuir/Desvincular tag a tarefa.
- Ver tarefas por tag.
- Consultar e gerir as suas próprias notificações (marcar como lida ou remover).

#### ⚙️ Ações do Sistema:
- Notificar automaticamente o utilizador sobre a adição de novos comentários nas suas tarefas.
- Gerar estatísticas sobre Tarefas (totais, pendentes, concluídas).
- Gerar estatísticas sobre Utilizadores (totais, ativos, percentagem de atividade).

---

## 📂 Estrutura do Projeto

A arquitetura segue o padrão em camadas, separando rotas, controladores, serviços e modelos de dados, além de middlewares para segurança e tratamento de erros.

```javascript
api/
├─ controllers/
│  ├─ taskController.js
│  ├─ userController.js
│  ├─ commentController.js
│  ├─ notificationController.js
│  ├─ assignmentController.js
│  └─ tagController.js
├─ middlewares/
│  └─ resolveEntityParam.js
├─ routes/
│  ├─ userRoutes.js
│  ├─ taskRoutes.js
│  ├─ commentRoutes.js
│  ├─ notificationRoutes.js
│  ├─ assignmentRoutes.js
│  └─ tagRoutes.js
├─ services/
│  ├─ taskService.js
│  ├─ userService.js
│  ├─ notificationService.js
│  ├─ assignmentService.js
│  ├─ tagService.js
│  └─ commentService.js
├─ utils/
│  ├─ validations.js
│  └─ validDatatype.js
└─ main.js
```

---

## 🚀 Como Executar o Projeto

#### Pré-requisitos

- **Node.js** instalado na sua máquina.
- Um cliente de API como **Insomnia** ou **Postman** para testar os endpoints.

#### Passos para inicialização

1. **Abra o terminal** na pasta raiz do projeto.
2. **Instale as dependências** do projeto (Express.js) executando:
   `npm install`
   _(Nota: Certifique-se de que o seu `package.json` possui a propriedade `"type": "module"` para suportar os imports modernos)._

3. **Inicie o servidor** executando:
   `npm run start`

4. O servidor estará operacional e a escutar requisições em: `http://localhost:3000`

---

# API Routes

---

## Users

### Consultar Usuários

_Nota: Rotas específicas como `/stats` devem ser registradas antes de rotas com parâmetros como `/:id`._

**✅ GET /users/stats** Retorna estatísticas agregadas relacionadas aos usuários.

**✅ GET /users** Retorna a lista de todos os usuários cadastrados.  
_Query params opcionais:_ `?sort=asc|desc&search=nome`

### Criar, Atualizar e Remover Usuários

**✅ POST /users** Cria um novo usuário.

**✅ PUT /users/:id** Atualiza completamente todos os dados do usuário com o `id` informado.

**✅ PATCH /users/:id** Alterna o status de ativo do usuário.

**✅ DELETE /users/:id** Remove o usuário com o `id` informado.

### User x Comments

**✅ GET /users/:id/comments** Retorna todos os comentários associados a um utilizador específico.

### User Notifications

**✅ GET /users/:id/notifications** Retorna a lista de todas as notificações de um usuário.

### User x Assignments

**✅ GET /users/:id/assignments** Retorna a lista de todas as tarefas às quais o usuário foi atribuído.

---

## Tasks

### Consultar Tarefas

**✅ GET /tasks/stats** Retorna estatísticas agregadas sobre as tarefas (ex: concluídas vs pendentes).

**✅ GET /tasks** Retorna a lista de todas as tarefas.  
_Query params opcionais:_ `?sort=asc|desc&search=titulo&done=true`

### Criar, Atualizar e Remover Tarefas

**✅ POST /tasks** Cria uma nova tarefa. O ID do usuário criador deve vir preferencialmente do token de autenticação ou no `body` da requisição.

**✅ PUT /tasks/:id** Atualiza completamente todos os dados da tarefa.

**✅ DELETE /tasks/:id** Remove a tarefa com o `id` informado.

### Task x Comments

**✅ GET /tasks/:id/comments** Retorna a lista de comentários de uma tarefa específica.

**✅ POST /tasks/:id/comments/:userId** Cria um novo comentário em uma tarefa.

### Task x Tags

**✅ GET /tasks/:id/tags** Retorna as tags de uma tarefa específica.

**✅ POST /tasks/:id/tags/:tagId** Associa uma tag existente a uma tarefa.

**✅ DELETE /tasks/:id/tags/:tagId** Remove uma tag específica de uma tarefa.

### Task x Assignments

**✅ GET /tasks/:id/assignments** Retorna a lista de todos os usuários atribuídos a uma tarefa específica.

**✅ POST /tasks/:id/assignments/:userId** Atribui um usuário a uma tarefa.

**✅ DELETE /tasks/:id/assignments/:userId** Remove a atribuição de um usuário específico de uma tarefa.

---

## Comments

**✅ GET /comments** retorna a lista de todos os comentários.

**✅ PUT /comments/:id** Atualiza o texto de um comentário existente.

**✅ DELETE /comments/:id** Remove o comentário com o `id` informado.

---

## Tags

**✅ GET /tags** Retorna a lista de todas as tags criadas no sistema.

**✅ GET /tags/:id/tasks** Retorna a lista de tarefas marcadas com uma tag específica.

**✅ POST /tags** Cria uma nova tag.

**✅ PUT /tags/:id** Atualiza os dados de uma tag existente (ex: cor, título).

**✅ DELETE /tags/:id** Remove a tag do sistema.

---

## Notifications


**✅ GET /notifications** Retorna a lista de todas as notificações criadas no sistema.

**✅ PATCH /notifications/:id** Atualiza os dados de uma notificação existente (ex: marcar como lida enviando `{ "read": true }`).

**✅ DELETE /notifications/:id** Remove a notificação com o `id` informado.

---

## Assignments

**✅ GET /assignments** Retorna a lista de todas as atribuições cadastradas no sistema.

**✅ DELETE /assignments/:id** Remove a atribuição com o `id` informado.