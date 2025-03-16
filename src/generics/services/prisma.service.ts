import * as TP from "../../types";

export class PrismaService<T> implements TP.IService<T> {
  protected model: any;

  constructor(model: any) {
    this.model = model;
  }

   async findAndValidate(userId: string | undefined, id: string): Promise<T> {
    const item = await this.model.findUnique({ where: { id } });
    if (!item) throw new Error("Not Found");
    if (userId && item.userId !== userId) throw new Error("Forbidden: This data does not belong to the user");
    return item;
  }

  async getById(id: string, userId?: string | undefined): Promise<T> {
    return this.findAndValidate(userId, id);
  }

  async create(data: Partial<T>): Promise<T> {
    try {
      return await this.model.create({ data });
    } catch (error) {
      console.error("\n ❌ Erro no create:", error);
      throw error;
    }
  }

  async update(id: string, data: Partial<T>, userId?: string | undefined): Promise<T> {
    await this.findAndValidate(userId, id);
    return this.model.update({ where: { id }, data });
  }

  async delete(id: string, userId?: string | undefined): Promise<T> {
    await this.findAndValidate(userId, id);
    return this.model.delete({ where: { id } });
  }

  async getAll(): Promise<T[]> {
    return await this.model.findMany();
  }
}
