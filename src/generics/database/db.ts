// Importa o cliente Prisma
import { PrismaClient } from "@prisma/client";

// Cria uma instância do PrismaClient para interagir com o banco de dados
const db = new PrismaClient();

// Exporta a instância do PrismaClient para ser usada em outras partes da aplicação
export default db;
