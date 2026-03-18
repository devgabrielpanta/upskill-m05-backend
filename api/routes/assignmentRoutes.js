import express from "express";
import * as assignmentController from "../controllers/assignmentController.js";

const router = express.Router();

router.get("/", assignmentController.getAllAssignments);
router.delete("/:id", assignmentController.deleteAssignment);

export default router;