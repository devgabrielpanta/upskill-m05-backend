import express from "express";
import * as userController from "../controllers/userController.js";
import { checkUserExists } from "../middlewares/checkUserExists.js";

const router = express.Router();

router.get("/", userController.getUsers);
router.post("/", userController.createUser);
router.get("/stats", userController.getUserStats);
router.use("/:id", checkUserExists);
router.put("/:id", userController.updateUser);
router.patch("/:id", userController.toggleActiveUser);
router.delete("/:id", userController.deleteUser);

export default router;
