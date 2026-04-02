import express, { Application } from "express";
import UserController from "./controllers/userController";

const app: Application = express();
const PORT: number = 3000;

app.use(express.json());

// Routes
app.get("/users",         UserController.getAll);
app.get("/users/:id",     UserController.getById);
app.post("/users",        UserController.create);
app.put("/users/:id",     UserController.update);
app.delete("/users/:id",  UserController.delete);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

