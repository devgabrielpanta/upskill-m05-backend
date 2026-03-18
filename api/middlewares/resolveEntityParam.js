import { getUserById } from "../services/userService.js";

// Exemplo de middleware para resolver o parâmetro de usuário
// (descontinuado quando integrar com DB)
export const resolveUser = (paramName = "id") => {
  return (req, res, next) => {
    const userId = Number(req.params[paramName]);

    if (Number.isNaN(userId)) {
      return res.status(400).json({ error: "Invalid user id" });
    }

    const user = getUserById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    req.user = user;

    next();
  };
};