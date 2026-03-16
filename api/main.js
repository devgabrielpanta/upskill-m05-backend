import express from "express";
import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log("Servidor em http://localhost:3000");
});

// ============================================================================
//                             GLOBAL VARIABLES
// ============================================================================
// [guiados_02_03] Exercício 5 - Cria um array tags com objetos: id, name.
// [guiados_02_03] Exercício 6 - Cria um array taskTags para relacionar tarefas e tags.
// [guiados_02_03] Exercício 7 - Cria um array comments com objetos: id, taskId, userId, content.
// [guiados_02_03] Exercício 10 - Cria um array notifications com objetos: id, userId, message, read.
// [autonomos-02] Exercício 1 - Cria um array taskUsers com objetos: taskId e userId.
// [autonomos-02] Exercício 3 e 4 - (Implícito) Cria um array tasks para gerir as propriedades favorite e done.

// ============================================================================
//                             TASK & TAG ROUTES
// ============================================================================
// GET /tasks
// [autonomos-02] Exercício 3 - Listar tarefas concluídas e pendentes.
// Dica: Ler query parameter done (?done=true ou done=false), filtrar o array tasks usando filter() e retornar JSON apenas com tarefas correspondentes.

// PUT /tasks/favorite
// [autonomos-02] Exercício 4 - Marcar tarefa como favorita.
// Body JSON esperado: taskId, favorite.
// Dica: adicionar propriedade favorite a tarefas, atualizar a tarefa correspondente no array tasks e retornar o objeto atualizado.

// GET /tags
// [guiados_02_03] Exercício 5 - Retorna todas as tags.

// POST /task-tags
// [guiados_02_03] Exercício 6 - Adicionar tag a tarefa.
// Body JSON esperado: taskId, tagId.

// POST /task-users
// [autonomos-02] Exercício 1 - Atribuir múltiplos utilizadores a uma tarefa.
// Body JSON esperado: taskId, userId.

// ============================================================================
//                             COMMENT ROUTES
// ============================================================================
// GET /comments
// [guiados_02_03] Exercício 7 - Retorna comentários de uma tarefa específica via query params. (Ex: /comments?taskId=1)

// POST /comments
// [guiados_02_03] Exercício 8 - Adicionar comentário.
// Body JSON esperado: taskId, userId, content.
// Dica: adicionar ao array comments com id automático e com a propriedade resolved: false inicialmente.
// [autonomos-02] Exercício 2 - Notificação automática ao adicionar comentário.
// Dica: Após adicionar o comentário, cria um objeto notifications com message informando sobre o comentário para o userId do comentário.

// PUT /comments
// [guiados_02_03] Exercício 9 - Marcar comentário como resolvido.
// Body JSON esperado: id, resolved. Dica: atualizar para true.

// ============================================================================
//                             NOTIFICATION ROUTES
// ============================================================================
// GET /notifications
// [guiados_02_03] Exercício 10 - Retorna notificações de um utilizador específico via query params. (Ex: /notifications?userId=1)
