export const filter = {
  description: "Filtra transações por nome, valor, data, etc.",
  tags: ["Transactions"],
  querystring: {
    type: "object",
    properties: {
      name: { type: "string" },
      value: { type: "number" },
      date: { type: "string", format: "date-time" },
    },
  },
  response: {
    200: {
      description: "Transações filtradas com sucesso",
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
              value: { type: "number" },
              date: { type: "string", format: "date-time" },
            },
          },
        },
      },
    },
  },
};
