import { Controller } from "../../../generics/controllers/fastify.controller";
import { TransactionService } from "./transaction.service";
import * as TP from "../../../types";

export class TransactionController extends Controller<TP.TransactionType> {
  constructor() {
    super(new TransactionService());
  }

  async filter(req: FastifyRequest<{ Params: { userId: string }; Querystring: any }>, reply: FastifyReply) {
    try {
      const { userId } = req.params;
      const result = await this.service.filter(userId, req.query);
      reply.send({ success: true, data: result });
    } catch (error) {
      reply.status(500).send({ success: false, message: "Internal Server Error", error });
    }
  }
}
