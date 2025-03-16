// Esquema de validação para a criação de um novo usuário
export const create = {
  // Descrição da operação para a documentação do Swagger
  description: "Cria um novo usuário",
  // Tags para categorizar a rota no Swagger
  tags: ["Users"],
  // Definição do corpo da requisição
  body: {
    type: "object",
    // Campos obrigatórios no corpo da requisição
    required: ["name", "email", "username", "password"],
    // Propriedades do corpo da requisição
    properties: {
      name: { type: "string" }, // Nome do usuário
      email: { type: "string", format: "email" }, // Email do usuário, validado como email
      username: { type: "string" }, // Nome de usuário
      password: { type: "string", minLength: 6 }, // Senha do usuário, com no mínimo 6 caracteres
      amount: { type: "number", default: 0 }, // Valor inicial opcional, padrão é 0
    },
  },
  // Definição das respostas possíveis
  response: {
    // Resposta para criação bem-sucedida
    201: {
      description: "Usuário criado com sucesso",
      type: "object",
      properties: {
        success: { type: "boolean" }, // Indica se a operação foi bem-sucedida
        data: {
          type: "object",
          properties: {
            id: { type: "string" }, // ID do usuário criado
            name: { type: "string" }, // Nome do usuário criado
            email: { type: "string" }, // Email do usuário criado
            username: { type: "string" }, // Nome de usuário criado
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
