// Importa as dependências necessárias
import { FastifyInstance } from "fastify";
import { glob } from "glob";
import path from "path";
import { fileURLToPath } from "url";
import * as TP from "../types";

// Define constantes para obter o nome do arquivo atual e seu diretório
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Carrega as rotas de um arquivo especificado.
 * @param file - O caminho do arquivo de rotas.
 * @returns Um objeto contendo as rotas ou null se não houver rotas.
 */
async function loadRoutes(file: string): Promise<{ [key: string]: TP.IRoute } | null> {
  try {
    const routes = await import(file);
    return routes.default || null;
  } catch (error) {
    console.error(`Erro ao importar o arquivo ${file}:`, error);
    return null;
  }
}

/**
 * Obtém o prefixo da rota com base no caminho do arquivo.
 * @param file - O caminho do arquivo de rotas.
 * @returns O prefixo da rota ou null se a estrutura do caminho for inválida.
 */
function getRoutePrefix(file: string): string | null {
  const relativePath = path.relative(path.join(__dirname, "../features"), file);
  const parts = relativePath.split(path.sep);

  const version = parts[0];
  const resource = parts[1];

  if (!version || !resource) {
    console.warn(`⚠️ Estrutura inválida para definir prefixo: ${file}`);
    return null;
  }

  return `/${version}/${resource}`;
}

/**
 * Registra todas as rotas encontradas nos arquivos de rotas na instância do Fastify.
 * @param fastify - A instância do Fastify onde as rotas serão registradas.
 */
export async function registerRoutes(fastify: FastifyInstance) {
  // Encontra todos os arquivos de rotas que correspondem ao padrão especificado
  const routeFiles = glob.sync(path.join(__dirname, "../features/v*/**/*.routes.ts"));

  // Itera sobre cada arquivo de rotas encontrado
  for (const file of routeFiles) {
    // Carrega as rotas do arquivo
    const routes = await loadRoutes(file);

    if (!routes) {
      console.warn(`⚠️ Nenhuma rota encontrada no arquivo ${file}`);
      continue;
    }

    // Obtém o prefixo da rota com base no caminho do arquivo
    const routePrefix = getRoutePrefix(file);

    if (!routePrefix) {
      continue;
    }

    // Itera sobre cada rota no arquivo de rotas
    for (const routeKey in routes) {
      const route = routes[routeKey];

      // Verifica se a rota possui os atributos necessários
      if (route && typeof route.method === 'string' && typeof route.url === 'string' && typeof route.handler === 'function') {
        // Registra a rota na instância do Fastify com o prefixo adicionado ao URL
        fastify.route({
          ...route,
          url: `${routePrefix}${route.url}`,
        });
      } else {
        console.warn(`⚠️ Rota inválida no arquivo ${file}:`, route);
      }
    }
  }
}
