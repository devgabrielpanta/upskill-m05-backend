import express from "express";
import * as userController from "../controllers/userController.js";
import * as commentController from "../controllers/commentController.js";
import * as notificationController from "../controllers/notificationController.js";
import { checkUserExists } from "../middlewares/checkUserExists.js";

const router = express.Router();

router.get("/", userController.getUsers); // GET /users - Retorna a lista de todos os usuários cadastrados.
router.get("/stats", userController.getUserStats); // GET /users/stats - Retorna estatísticas agregadas relacionadas aos usuários.
router.post("/", userController.createUser); // POST /users - Cria um novo usuário.

router.use("/:id", checkUserExists); // Middleware do jeito que o professor pediu.
router.get("/:id/comments", commentController.getCommentsByUserId); // GET /users/:id/comments - Retorna todos os comentários associados a um utilizador específico.
router.get("/:id/notifications", notificationController.getNotificationsByUserId); // GET /users/:id/notifications - Retorna a lista de todas as notificações de um usuário.
router.put("/:id", userController.updateUser); // PUT /users/:id Atualiza completamente todos os dados do usuário com o `id` informado.
router.patch("/:id", userController.toggleActiveUser); // PATCH /users/:id - Alterna o status de ativo do usuário.
router.delete("/:id", userController.deleteUser); // DELETE /users/:id - Remove o usuário com o `id` informado.

export default router;
