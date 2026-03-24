# 🧩 Backend — Mini ClickUp

- Autor - Gabriel: [@devgabrielpanta](https://www.github.com/devgabrielpanta)
- Repositorio ➡️ [Acessar repositorio](https://github.com/devgabrielpanta/upskill-m05-backend)

---

## 📋 Sobre o Projeto

Este é um projeto acadêmico desenvolvido com o objetivo de criar uma API simples que imita um serviço para uma plataforma de gestão de tarefas (inspirado em ferramentas como o ClickUp), como parte do Módulo 05 - Backend: Node.js e APIs do programa UPSKILL.

Esta API RESTful foi construída utilizando Node.js e Express.js, operando com uma base de dados relacional MySQL. O sistema permite a gestão do ciclo de vida de tarefas, incluindo a criação de utilizadores, atribuição de responsáveis, adição de comentários, categorização com tags e um sistema de notificações. O foco principal do desenvolvimento foi aplicar conceitos práticos de roteamento, interação segura com banco de dados (proteção contra SQL Injection), arquitetura em camadas (Routes, Controllers, Services e Repositories), middlewares e boas práticas de organização de código.

#### ⚠️ Disclaimer

Este repositório contém um projeto acadêmico desenvolvido para fins de avaliação. É importante salientar que as tecnologias utilizadas, a arquitetura do código e a lógica de negócio foram estritamente determinadas pelos requisitos do professor e do enunciado, não refletindo necessariamente as minhas escolhas técnicas num cenário de produção real (como, por exemplo, a adoção de JavaScript puro em vez de TypeScript, ou o uso de raw queries SQL em vez de um ORM).

Para a aprovação neste módulo, as seguintes premissas e restrições técnicas tiveram de ser obrigatoriamente seguidas:

- **Stack e Retorno:** Utilização exclusiva de Node.js com Express, com todas as respostas padronizadas em JSON.
- **Persistência Relacional:** Integração obrigatória com banco de dados MySQL utilizando a biblioteca mysql2, estruturando as tabelas via scripts DDL e consumindo os dados através do padrão Repository.
- **Escopo Inflexível:** Entrega exata de todos os endpoints e lógicas de negócio mencionados em aula e nos exercícios propostos.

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

A arquitetura segue o padrão em camadas, separando rotas, controladores, serviços e repositório de dados, além de middlewares para segurança e tratamento de erros.

```javascript
api/
├─ controllers/
│  ├─ assignmentController.js
│  ├─ commentController.js
│  ├─ notificationController.js
│  ├─ tagController.js
│  ├─ taskController.js
│  ├─ taskTagController.js
│  └─ userController.js
├─ lib/
│  └─ db.js
├─ middlewares/
│  └─ resolveEntityParam.js
├─ repositories/
│  ├─ assignmentRepository.js
│  ├─ commentRepository.js
│  ├─ notificationRepository.js
│  ├─ tagRepository.js
│  ├─ taskRepository.js
│  ├─ taskTagRepository.js
│  └─ userRepository.js
├─ routes/
│  ├─ assignmentRoutes.js
│  ├─ commentRoutes.js
│  ├─ notificationRoutes.js
│  ├─ tagRoutes.js
│  ├─ taskRoutes.js
│  └─ userRoutes.js
├─ services/
│  ├─ assignmentService.js
│  ├─ commentService.js
│  ├─ notificationService.js
│  ├─ tagService.js
│  ├─ taskService.js
│  ├─ taskTagService.js
│  └─ userService.js
├─ utils/
│  ├─ validations.js
│  ├─ parseDatatypes.js
│  └─ validDatatype.js
└─ main.js
```

---

## 🚀 Como Executar o Projeto

#### Pré-requisitos

- **Node.js** instalado na sua máquina.
- **MySQL** instalado e em execução localmente ou remotamente.
- **MySQL Workbench** (ou outro cliente de gestão de base de dados da sua preferência) - *Opcional, mas recomendado*.
- Um cliente de API como **Insomnia** ou **Postman** para testar os endpoints.

#### Configuração da Base de Dados

1. Na raiz do projeto, aceda à pasta `.database/`.
2. Abra o seu cliente MySQL e execute o script `ddl-create-tables.sql` para criar a base de dados e todas as tabelas necessárias.
3. *(Opcional)* Para facilitar os testes, execute o script `data-mockup.sql` para popular as tabelas com dados iniciais (mock).

#### Variáveis de Ambiente

1. Localize o ficheiro `.env.public` na raiz do repositório.
2. Crie uma cópia deste ficheiro e renomeie-a para `.env` (este ficheiro será ignorado pelo Git).
3. Preencha as variáveis no `.env` com as suas credenciais de acesso ao MySQL (ex: `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`).

#### Passos para Inicialização do Servidor

1. **Abra o terminal** na pasta raiz do projeto.
2. **Instale as dependências** do projeto executando:
   `npm install`
   *(Nota: Certifique-se de que o seu `package.json` possui a propriedade `"type": "module"` para suportar os imports modernos do ES Modules).*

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

**✅ PATCH /tasks/:id/complete** Altera o status de finalizado da tarefa.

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