import { ExpensesController } from "./expenses.controller";
import * as Schemas from "./schemas";

const expensesController = new ExpensesController();

export default {
  getAll: {
    method: "GET",
    url: "/:userId/all",
    schema: Schemas.getAll,
    handler: expensesController.getAll.bind(expensesController),
  },
  getById: {
    method: "GET",
    url: "/:userId/:id",
    schema: Schemas.getById,
    handler: expensesController.getById.bind(expensesController),
  },
  delete: {
    method: "DELETE",
    url: "/:userId/del/:id",
    schema: Schemas.deleteId,
    handler: expensesController.delete.bind(expensesController),
  },
  create: {
    method: "POST",
    url: "/:userId/new",
    schema: Schemas.create,
    handler: expensesController.create.bind(expensesController),
  },
  update: {
    method: "PUT",
    url: "/:userId/up/:id",
    schema: Schemas.update,
    handler: expensesController.update.bind(expensesController),
  },
  filter: {
    method: "GET",
    url: "/:userId/filter",
    schema: Schemas.filter,
    handler: expensesController.filter.bind(expensesController),
  },
};
