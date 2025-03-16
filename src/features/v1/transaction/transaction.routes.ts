import { TransactionController } from "./transaction.controller";
import * as Schemas from "./schemas";

const transactionController = new TransactionController();

export default {
  getAll: {
    method: "GET",
    url: "/:userId/all",
    schema: Schemas.getAll,
    handler: transactionController.getAll.bind(transactionController),
  },
  getById: {
    method: "GET",
    url: "/:userId/:id",
    schema: Schemas.getById,
    handler: transactionController.getById.bind(transactionController),
  },
  delete: {
    method: "DELETE",
    url: "/:userId/del/:id",
    schema: Schemas.deleteId,
    handler: transactionController.delete.bind(transactionController),
  },
  create: {
    method: "POST",
    url: "/:userId/new",
    schema: Schemas.create,
    handler: transactionController.create.bind(transactionController),
  },
  update: {
    method: "PUT",
    url: "/:userId/up/:id",
    schema: Schemas.update,
    handler: transactionController.update.bind(transactionController),
  },
  filter: {
    method: "GET",
    url: "/:userId/filter",
    schema: Schemas.filter,
    handler: transactionController.filter.bind(transactionController),
  },
};
