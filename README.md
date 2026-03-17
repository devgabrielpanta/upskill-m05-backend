# Backend — Mini ClickUp
---

**_TO DO_**

---
4. Notifications
5. Tags
6. Favorites
7. Indentação.

---

**_Descrição_**

---
## Disclaimer


## Premissas Adotadas

**Tarefas:**
* Campos obrigatórios: `title` e `category`.
* Só pode ser adicionada se houver um usuário como responsável.
* Não é marcada como completa ao ser adicionada (status padrão: pendente/`false`).
* Pode ser atribuída a um ou mais utilizadores além do responsável.

**Utilizadores:**
* Campos e validações padrão de usuário (nome, email, etc.).

**User actions:**
* CRUD assignments (usuários atribuídos a tarefas)              <-- pending
* Marcar/Desmarcar uma tarefa como favorita.                    <-- pending
* CRUD comentário em texto na tarefa.                           <-- pending
* CRUD tags (id/title).                                         <-- pending
* Atribuir/Desvincular tag a tarefa.                            <-- pending
* Ver tarefas por tag.                                          <-- pending
* Ver tarefas favoritas.                                        <-- pending

**System actions:**
* Notificar o utilizador sobre alterações de comentários.       <-- pending

---

## Estrutura do Projeto

A arquitetura segue o padrão em camadas, separando rotas, controladores, serviços e modelos de dados, além de middlewares para segurança e tratamento de erros.

```javascript
api/
├─ controllers/
│  ├─ taskController.js
│  ├─ userController.js
│  ├─ commentController.js              
│  ├─ favoriteController.js             
│  ├─ notificationController.js         
│  └─ tagController.js                  
├─ middlewares/
│  └─ checkUserExists.js
├─ models/                              
│  ├─ Task.js
│  ├─ User.js
│  ├─ Comment.js
│  ├─ Notification.js
│  └─ Tag.js
├─ routes/
│  ├─ userRoutes.js
│  ├─ taskRoutes.js
│  ├─ favoriteRoutes.js                
│  ├─ commentRoutes.js                 
│  ├─ notificationRoutes.js            
│  └─ tagRoutes.js                     
├─ services/
│  ├─ taskService.js
│  ├─ userService.js
│  ├─ favoriteService.js               
│  ├─ notificationService.js           
│  ├─ tagService.js                    
│  └─ commentService.js                
├─ utils/
│  ├─ validations.js
│  └─ validDatatype.js
└─ main.js
```

# API Routes

---

## Users

### Consultar Usuários
*Nota: Rotas específicas como `/stats` devem ser registradas antes de rotas com parâmetros como `/:id`.*

**✅ GET /users/stats** Retorna estatísticas agregadas relacionadas aos usuários.

**✅ GET /users** Retorna a lista de todos os usuários cadastrados.  
*Query params opcionais:* `?sort=asc|desc&search=nome`

### Criar, Atualizar e Remover Usuários

**✅ POST /users** Cria um novo usuário.

**✅ PUT /users/:id** Atualiza completamente todos os dados do usuário com o `id` informado.

**✅ PATCH /users/:id** Alterna o status de ativo do usuário.

**✅ DELETE /users/:id** Remove o usuário com o `id` informado.

### User x Comments

**✅ GET /users/:id/comments** Retorna todos os comentários associados a um utilizador específico.

### User Notifications

**❌ GET /users/:id/notifications** Retorna a lista de todas as notificações de um usuário.

---

## Tasks

### Consultar Tarefas

**✅ GET /tasks/stats** Retorna estatísticas agregadas sobre as tarefas (ex: concluídas vs pendentes).

**✅ GET /tasks** Retorna a lista de todas as tarefas.  
*Query params opcionais:* `?sort=asc|desc&search=titulo&done=true`

### Criar, Atualizar e Remover Tarefas

**✅ POST /tasks** Cria uma nova tarefa. O ID do usuário criador deve vir preferencialmente do token de autenticação ou no `body` da requisição.

**✅ PUT /tasks/:id** Atualiza completamente todos os dados da tarefa.

**✅ DELETE /tasks/:id** Remove a tarefa com o `id` informado.

### Task x Comments

**✅ GET /tasks/:id/comments** Retorna a lista de comentários de uma tarefa específica.

**✅ POST /tasks/:id/comments** Cria um novo comentário em uma tarefa. O `userId` e o texto do comentário devem ser enviados no `body` da requisição.

---

## Comments

**✅ GET /comments** retorna a lista de todos os comentários.

**✅ PUT /comments/:id** Atualiza o texto de um comentário existente.

**✅ DELETE /comments/:id** Remove o comentário com o `id` informado.

---

## Favorite Tasks

**❌ GET /users/:userId/favorites** Retorna a lista de tarefas favoritas de um usuário específico.

**❌ POST /users/:userId/favorites** Marca uma tarefa como favorita para o usuário. O `taskId` deve ser enviado no `body` da requisição.

**❌ DELETE /users/:userId/favorites/:taskId** Remove uma tarefa específica da lista de favoritas do usuário.

---

## Tags

### Gerenciar Tags Globais

**❌ GET /tags** Retorna a lista de todas as tags criadas no sistema.

**❌ POST /tags** Cria uma nova tag.

**❌ PUT /tags/:id** Atualiza os dados de uma tag existente (ex: cor, título).

**❌ DELETE /tags/:id** Remove a tag do sistema.

### Associação de Tags a Tarefas

**❌ GET /tags/:id/tasks** Retorna todas as tarefas associadas a uma tag específica.

**❌ POST /tasks/:taskId/tags** Associa uma tag existente a uma tarefa. O `tagId` deve ser enviado no `body`.

**❌ DELETE /tasks/:taskId/tags/:tagId** Remove uma tag específica de uma tarefa.

---

## Notifications
*Nota: Notificações são criadas automticamente pelo sistema então não há rota para PUT.*

**❌ GET /notifications** Retorna a lista de todas as notificações criadas no sistema.

**❌ PATCH /notifications/:id** Atualiza os dados de uma notificação existente (ex: marcar como lida enviando `{ "read": true }`).

**❌ DELETE /notifications/:id** Remove a notificação com o `id` informado.