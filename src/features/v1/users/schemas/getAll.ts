// Esquema de validação para obter todos os usuários
export const getAll = {
  // Descrição da operação para a documentação do Swagger
  description: "Retorna todos os usuários",
  // Tags para categorizar a rota no Swagger
  tags: ["Users"],
  // Definição das respostas possíveis
  response: {
    // Resposta para obtenção bem-sucedida
    200: {
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" }, // ID do usuário
              name: { type: "string" }, // Nome do usuário
              email: { type: "string" }, // Email do usuário
              amount: { type: "number" }, // Quantidade associada ao usuário
              username: { type: "string" }, // Nome de usuário
            },
          },
        },
      },
    },
  },
};
