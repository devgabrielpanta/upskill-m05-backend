import express from "express";
import assignmentRoutes from "./routes/assignmentRoutes.js";
import commentRoutes from "./routes/commentRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import tagRoutes from "./routes/tagRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);
app.use("/comments", commentRoutes);
app.use("/notifications", notificationRoutes);
app.use("/assignments", assignmentRoutes);
app.use("/tags", tagRoutes);

app.listen(3000, () => {
  console.log("Servidor em http://localhost:3000");
});
