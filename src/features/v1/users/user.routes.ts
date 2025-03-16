// Importa o controlador de usuário
import { UserController } from "./user.controller";
// Importa os esquemas de validação
import * as Schemas from "./schemas";

// Cria uma instância do UserController
const userController = new UserController();

// Exporta as rotas de usuário
export default {
  // Rota para obter um usuário pelo ID
  getById: {
    method: "GET",
    url: "/:id",
    schema: Schemas.getById,
    handler: userController.getById.bind(userController),
  },
  // Rota para deletar um usuário pelo ID
  delete: {
    method: "DELETE",
    url: "/:id/del",
    schema: Schemas.deleteId,
    handler: userController.delete.bind(userController),
  },
  // Rota para criar um novo usuário
  create: {
    method: "POST",
    url: "/new",
    schema: Schemas.create,
    handler: userController.create.bind(userController),
  },
  // Rota para atualizar um usuário pelo ID
  update: {
    method: "PUT",
    url: "/:id/up",
    schema: Schemas.update,
    handler: userController.update.bind(userController),
  },
};
