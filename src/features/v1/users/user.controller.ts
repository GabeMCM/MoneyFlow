// Importa a classe base Controller do Fastify
import { Controller } from "../../../generics/controllers/fastify.controller";
// Importa o serviço de usuário
import { UserService } from "./user.service";
// Importa os tipos necessários
import * as TP from "../../../types";

// Define a classe UserController que estende a classe base Controller para o tipo UserType
export class UserController extends Controller<TP.UserType> {
  /**
   * Construtor da classe UserController.
   * Inicializa a classe base Controller com uma instância do UserService.
   */
  constructor() {
    super(new UserService());
  }
}
