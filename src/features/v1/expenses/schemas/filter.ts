export const filter = {
  description: "Filtra despesas por tipo, nome, valor, etc.",
  tags: ["Expenses"],
  querystring: {
    type: "object",
    properties: {
      name: { type: "string" },
      type: { type: "string" },
      valor: { type: "number" },
    },
  },
  response: {
    200: {
      description: "Despesas filtradas com sucesso",
      type: "object",
      properties: {
        success: { type: "boolean" },
        data: {
          type: "array",
          items: {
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
    },
  },
};
