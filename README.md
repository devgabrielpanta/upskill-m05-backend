# Backend — Mini ClickUp
---

**_Descrição_**

---
## Premissas adotadas
**Tarefas:**
* Campos obrigatórios: title e category.
* Só pode ser adicionada se houver um user como responsável.
* Não é marcada quando completa ao ser adicionada.
* Pode ser atribuída a um ou mais utilizadores além do responsável.

**Utilizadores:**
* Deve ter um user como responsável.

**User actions:**
* Marcar/Desmarcar uma tarefa como favorita.                    <-- pending
* CRUD comentário em texto a tarefa.                            <-- pending
* CRUD tags (id/title).                                         <-- pending
* Atribuir/Desvincular tag a tarefa.                            <-- pending
* Ver tarefas por tag.                                          <-- pending
* Ver tarefas favoritas.                                        <-- pending

**System actions:**
* Notificar o utilizador sobre alterações de comentários.       <-- pending

## Estrutura do Projeto
```javascript
api/
├─ controllers/
│  ├─ taskController.js
│  ├─ userController.js
│  └─ tagController.js
├─ middlewares/
│  └─ checkUserExists.js
├─ routes/
│  ├─ userRoutes.js
│  ├─ taskRoutes.js
│  └─ tagRoutes.js            <-- pending
├─ services/
│  ├─ taskService.js
│  ├─ userService.js
│  ├─ tagService.js           <-- pending
│  └─ commentService.js       <-- pending
├─ utils/
│  ├─ validations.js
│  └─ validDatatype.js
└─ main.js
```
---

**_Api Routes_**

---

## Users

### Consultar Usuários

**GET /users**  
Retorna a lista de todos os usuários cadastrados.

**GET /users?sort=asc|desc&search=nome**  
Retorna usuários filtrados pelo nome (`search`) e ordenados alfabeticamente (`sort`).

**GET /users/stats**  
Retorna estatísticas agregadas relacionadas aos usuários.

**GET /users/:id/comments** *(pendente)*  
Retorna todos os comentários associados a um utilizador específico.

---

### Criar, Atualizar e Remover Usuários

**POST /users**  
Cria um novo usuário.

**PUT /users/:id**  
Atualiza completamente todos os dados do usuário com o `id` informado.

**PATCH /users/:id**  
Atualiza parcialmente os dados de um usuário.

**DELETE /users/:id**  
Remove o usuário com o `id` informado.

---

## Tasks

### Consultar Tarefas

**GET /tasks**  
Retorna a lista de todas as tarefas.

**GET /tasks?sort=asc|desc&search=titulo&done=true** *(pendente)*  
Retorna tarefas filtradas pelo título (`search`), status de conclusão (`done`) e ordenadas (`sort`).

**GET /tasks/stats**  
Retorna estatísticas agregadas sobre as tarefas (por exemplo: concluídas vs pendentes).

**GET /tasks/:id/comments** *(pendente)*  
Retorna todos os comentários associados a uma tarefa específica.

---

### Criar, Atualizar e Remover Tarefas

**POST /tasks**  
Cria uma nova tarefa.

**PUT /tasks/:id**  
Atualiza completamente todos os dados da tarefa com o `id` informado.

**DELETE /tasks/:id**  
Remove a tarefa com o `id` informado.

---

## Comments

**GET /comments** *(pendente)*  
Retorna a lista de todos os comentários.

**POST /comments/:user/:task** *(pendente)*  
Cria um novo comentário associado a um usuário e a uma tarefa.

**PUT /comments/:id** *(pendente)*  
Atualiza os dados de um comentário existente.

**DELETE /comments/:id** *(pendente)*  
Remove o comentário com o `id` informado.

---

## Favorite Tasks

**GET /favorites** *(pendente)*  
Retorna todas as relações de tarefas favoritas.

**GET /favorites/:user** *(pendente)*  
Retorna a lista de tarefas favoritas de um usuário específico.

**POST /favorites/:user/:task** *(pendente)*  
Marca uma tarefa como favorita para um usuário.

**PUT /favorites/:id** *(pendente)*  
Atualiza uma relação de tarefa favorita.

**DELETE /favorites/:id** *(pendente)*  
Remove uma tarefa da lista de favoritas.

---

## Tags

**GET /tags** *(pendente)*  
Retorna a lista de todas as tags.

**GET /tags/:id/tasks** *(pendente)*  
Retorna todas as tarefas associadas a uma tag específica.

**POST /tags/:id/:task** *(pendente)*  
Associa uma tag a uma tarefa específica.