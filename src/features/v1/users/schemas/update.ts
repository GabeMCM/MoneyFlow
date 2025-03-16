// Esquema de validação para atualizar um usuário pelo ID
export const update = {
  // Descrição da operação para a documentação do Swagger
  description: "Atualiza um usuário por ID",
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
  // Definição do corpo da requisição
  body: {
    type: "object",
    properties: {
      name: { type: "string" }, // Nome do usuário
      email: { type: "string", format: "email" }, // Email do usuário, validado como email
      username: { type: "string" }, // Nome de usuário
      password: { type: "string", minLength: 6 }, // Senha do usuário, com no mínimo 6 caracteres
      amount: { type: "number" }, // Quantidade associada ao usuário
    },
  },
  // Definição das respostas possíveis
  response: {
    // Resposta para atualização bem-sucedida
    200: {
      description: "Usuário atualizado com sucesso",
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        data: {
          type: "object",
          properties: {
            id: { type: "string" }, // ID do usuário atualizado
            name: { type: "string" }, // Nome do usuário atualizado
            email: { type: "string" }, // Email do usuário atualizado
            username: { type: "string" }, // Nome de usuário atualizado
            amount: { type: "number" }, // Quantidade associada ao usuário atualizado
          },
        },
      },
    },
    // Resposta para erro de validação
    400: {
      description: "Erro de validação",
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        message: { type: "string" }, // Mensagem de erro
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
