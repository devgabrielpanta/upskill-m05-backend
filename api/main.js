import express from "express";
import assignmentRoutes from "./routes/assignment.routes.js";
import commentRoutes from "./routes/comment.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import taskRoutes from "./routes/task.routes.js";
import userRoutes from "./routes/user.routes.js";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);
app.use("/comments", commentRoutes);
app.use("/notifications", notificationRoutes);
app.use("/assignments", assignmentRoutes);
app.use("/tags", tagRoutes);

app.listen(3000, () => {
  console.log("Servidor em http://localhost:3000");
});
