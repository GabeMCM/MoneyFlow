// Esquema de validação para obter um usuário pelo ID
export const getById = {
  // Descrição da operação para a documentação do Swagger
  description: "Busca um usuário por ID",
  // Tags para categorizar a rota no Swagger
  tags: ["Users"],
  // Definição dos parâmetros da requisição
  params: {
    type: "object",
    properties: {
      id: { type: "string" }, // ID obrigatório na URL
    },
    required: ["id"], // Torna obrigatório
  },
  // Definição das respostas possíveis
  response: {
    // Resposta para obtenção bem-sucedida
    200: {
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        data: {
          type: "object",
          properties: {
            id: { type: "string" }, // ID do usuário
            name: { type: "string" }, // Nome do usuário
            email: { type: "string" }, // Email do usuário
            amount: { type: "number" }, // Quantidade associada ao usuário
            username: { type: "string" }, // Nome de usuário
            transactions: { type: "array" },
            expenses: { type: "array" }
          },
        },
      },
    },
    // Resposta para usuário não encontrado
    404: {
      description: "Usuário não encontrado",
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        message: { type: "string" }, // Mensagem de erro
      },
    },
  },
};
