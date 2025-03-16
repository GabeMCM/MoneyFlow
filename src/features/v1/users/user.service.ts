import db from "../../../generics/database/db"; // Importa a instância do PrismaClient
import { PrismaService } from "../../../generics/services/prisma.service"; // Importa a classe PrismaService
import * as TP from "../../../types"; // Importa os tipos necessários

// Define a classe UserService que estende a PrismaService para o tipo UserType
export class UserService extends PrismaService<TP.UserType> {
  /**
   * Construtor da classe UserService.
   * Inicializa a classe base PrismaService com o modelo de usuário do Prisma.
   */
  constructor() {
    super(db.user);
  }

  /**
   * Obtém um usuário pelo seu ID.
   * @param id - O ID do usuário a ser obtido.
   * @returns O usuário encontrado ou null se não existir.
   */
  async getById(id: string): Promise<TP.UserType | null> {
    return await this.model.findUnique({
      where: { id },
      include: {
        transactions: true,
        expenses: true,
      },
    });
  }
}
