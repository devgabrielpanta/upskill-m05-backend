import express from "express";
import * as taskController from "../controllers/taskController.js";
import * as commentController from "../controllers/commentController.js";

const router = express.Router();

router.get("/", taskController.getTasks); // GET /tasks - Retorna a lista de todas as tarefas. Suporta os seguintes parâmetros de query opcionais para filtragem e ordenação:
// - `sort`: ordena as tarefas por data de criação (`asc` para ascendente, `desc` para descendente).
// - `search`: filtra as tarefas cujo título contenha a string de busca (case-insensitive).
// - `done`: filtra as tarefas pelo status de conclusão (`true` ou `false`).
router.get("/stats", taskController.getTaskStats); // GET /tasks/stats** Retorna estatísticas agregadas sobre as tarefas (ex: concluídas vs pendentes).
router.post("/", taskController.createTask); // POST /tasks - Cria uma nova tarefa.
router.put("/:id", taskController.updateTask); // PUT /tasks/:id - Atualiza completamente todos os dados da tarefa com o `id` informado.
router.delete("/:id", taskController.deleteTask); // DELETE /tasks/:id - Remove a tarefa com o `id` informado.

// Task x Comments
router.get("/:id/comments", commentController.getCommentsByTaskId); // GET /tasks/:id/comments - Retorna a lista de comentários de uma tarefa específica.
router.post("/:id/comments", commentController.createComment); // POST /tasks/:id/comments - Cria um novo comentário em uma tarefa. O `userId` e o texto do comentário devem ser enviados no `body` da requisição.
export default router;
