export const create = {
  description: "Cria uma nova despesa",
  tags: ["Expenses"],
  body: {
    type: "object",
    properties: {
      name: { type: "string" },
      type: { type: "string" },
      duration: { type: "number", minimum: 1 },
      valor: { type: "number", minimum: 0 },
    },
    required: ["name", "type", "duration", "valor"],
  },
  params: {
    type: "object",
    required: ["userId"],
    properties: {
      userId: { type: "string" },
    },
  },
  response: {
    201: {
      description: "Despesa criada com sucesso",
      type: "object",
      properties: {
        success: { type: "boolean" },
        data: {
          type: "object",
          properties: {
            id: { type: "string" },
            name: { type: "string" },
            type: { type: "string" },
            duration: { type: "number" },
            valor: { type: "number" },
          },
        },
      },
    },
    400: {
      description: "Erro de validação",
      type: "object",
      properties: {
        success: { type: "boolean" },
        message: { type: "string" },
      },
    },
  },
};
