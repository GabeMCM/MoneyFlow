import { FastifyRequest, FastifyReply } from "fastify";
import * as TP from "../../types";

export class Controller<T> implements TP.IController<T, FastifyRequest, FastifyReply> {
  protected service: TP.IService<T>;

  constructor(service: TP.IService<T>) {
    this.service = service;
  }

  async getById(req: FastifyRequest<{ Params: {id: string; userId?: string } }>, reply: FastifyReply) {
    try {
      const { id, userId } = req.params;
      const result = await this.service.getById(id, userId);
      if (!result) {
        return reply.status(404).send({ success: false, message: "Not Found" });
      }
      reply.send({ success: true, data: result });
    } catch (error) {
      reply.status(500).send({ success: false, message: "Internal Server Error", error });
    }
  }

  async getAll(req: FastifyRequest, reply: FastifyReply) {
    try {
      const result = await this.service.getAll();
      reply.send({ success: true, data: result });
    } catch (error) {
      reply.status(500).send({ success: false, message: "Internal Server Error", error });
    }
  }

  async create(req: FastifyRequest<{ Body: T }>, reply: FastifyReply) {
    try {
      const data = req.body as T;
      const result = await this.service.create(data);
      reply.status(201).send({ success: true, data: result });
    } catch (error) {
      reply.status(500).send({ success: false, message: "Internal Server Error", error });
    }
  }

  async update(req: FastifyRequest<{ Params: { userId?: string; id: string }; Body: Partial<T> }>, reply: FastifyReply) {
    try {
      const { userId, id } = req.params;
      const data = req.body as Partial<T>;
      const result = await this.service.update(id, data, userId);
      reply.send({ success: true, data: result });
    } catch (error) {
      reply.status(500).send({ success: false, message: "Internal Server Error", error });
    }
  }

  async delete(req: FastifyRequest<{ Params: { userId?: string; id: string } }>, reply: FastifyReply) {
    try {
      const { userId, id } = req.params;
      await this.service.delete(id, userId);
      reply.status(204).send();
    } catch (error) {
      reply.status(500).send({ success: false, message: "Internal Server Error", error });
    }
  }
}
