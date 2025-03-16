import { RouteHandlerMethod } from "fastify";

// Define a interface para uma rota
export interface IRoute {
  method: string;
  url: string;
  handler: RouteHandlerMethod;
}

// Define a interface para um controlador
export interface IController<T, Req = unknown, Res = unknown> {
  getById(req: Req, res: Res): Promise<void>;
  getAll(req: Req, res: Res): Promise<void>;
  create(req: Req, res: Res): Promise<void>;
  update(req: Req, res: Res): Promise<void>;
  delete(req: Req, res: Res): Promise<void>;
}

// Define a interface para um serviço
export interface IService<T> {
  findAndValidate(id: string, userId?: string | undefined): Promise<T>;
  getById(id: string, userId?: string | undefined): Promise<T | null>;
  update(id: string, data: Partial<T>, userId?: string | undefined): Promise<T>;
  create(data: T): Promise<T>;
  delete(id: string, userId?: string | undefined): Promise<T>;
  getAll(): Promise<T[]>;
}
