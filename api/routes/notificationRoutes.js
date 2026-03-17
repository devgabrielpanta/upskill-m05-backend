import express from "express";
import * as notificationController from "../controllers/notificationController.js";

const router = express.Router();

router.get("/", notificationController.getNotifications); // GET /notifications - retorna a lista de todas as notificações.
router.put("/:id", notificationController.updateNotification); // PUT /notifications/:id - Atualiza os dados de uma notificação existente
router.delete("/:id", notificationController.deleteNotification); // DELETE /notifications/:id - Remove a notificação com o id informado.

export default router;
