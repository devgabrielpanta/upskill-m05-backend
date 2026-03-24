import express from "express";
import * as assignmentController from "../controllers/assignment.controller.js";

const router = express.Router();

router.get("/", assignmentController.getAllAssignments);
router.delete("/:assignmentId", assignmentController.deleteAssignment);

export default router;