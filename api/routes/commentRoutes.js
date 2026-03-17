import express from "express";
import * as commentController from "../controllers/commentController.js";

const router = express.Router();

router.get("/", commentController.getComments); // GET /comments - retorna a lista de todos os comentários.
router.put("/:id", commentController.updateComment); // PUT /comments/:id - Atualiza o texto de um comentário existente
router.delete("/:id", commentController.deleteComment); // DELETE /comments/:id - Remove o comentário com o id informado.

export default router;
