import { Request, Response } from "express";
import UserModel from "../models/userModel";
import UserView from "../views/userView";
import { CreateUserDTO, UpdateUserDTO } from "../types/user.types";

class UserController {
  // GET /users
  static getAll(_req: Request, res: Response): void {
    try {
      const users = UserModel.getAll();
      res.json(UserView.renderUsers(users));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(500).json(UserView.renderError(message, 500));
    }
  }

  // GET /users/:id
  static getById(req: Request<{ id: string }>, res: Response): void {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json(UserView.renderError("Invalid ID format"));
        return;
      }

      const user = UserModel.getById(id);
      if (!user) {
        res.status(404).json(UserView.renderError("User not found", 404));
        return;
      }

      res.json(UserView.renderUser(user));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(500).json(UserView.renderError(message, 500));
    }
  }

  // POST /users
  static create(
    req: Request<{}, {}, CreateUserDTO>,
    res: Response
  ): void {
    try {
      const newUser = UserModel.create(req.body);
      res.status(201).json(UserView.renderUser(newUser));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(400).json(UserView.renderError(message));
    }
  }

  // PUT /users/:id
  static update(
    req: Request<{ id: string }, {}, UpdateUserDTO>,
    res: Response
  ): void {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json(UserView.renderError("Invalid ID format"));
        return;
      }

      const updatedUser = UserModel.update(id, req.body);
      res.json(UserView.renderUser(updatedUser));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(400).json(UserView.renderError(message));
    }
  }

  // DELETE /users/:id
  static delete(req: Request<{ id: string }>, res: Response): void {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json(UserView.renderError("Invalid ID format"));
        return;
      }

      const deletedUser = UserModel.delete(id);
      res.json(
        UserView.renderSuccess(deletedUser, "User deleted successfully")
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(404).json(UserView.renderError(message, 404));
    }
  }
}

export default UserController;


