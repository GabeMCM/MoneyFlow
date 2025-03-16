// Esquema de validação para deletar um usuário pelo ID
export const deleteId = {
  // Descrição da operação para a documentação do Swagger
  description: "Deleta um usuário por ID",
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
    // Resposta para deleção bem-sucedida
    204: {
      description: "Usuário deletado com sucesso",
      type: "null",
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
    // Resposta para erro interno no servidor
    500: {
      description: "Erro interno no servidor",
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        message: { type: "string" }, // Mensagem de erro
        error: { type: "string" }, // Detalhes do erro
      },
    },
  },
};
