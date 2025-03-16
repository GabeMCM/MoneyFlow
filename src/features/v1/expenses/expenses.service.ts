import db from "../../../generics/database/db";
import { PrismaService } from "../../../generics/services/prisma.service";
import * as TP from "../../../types";

export class ExpensesService extends PrismaService<TP.ExpensesType> {
  constructor() {
    super(db.expense);
  }

  async filter(userId: string, query: any): Promise<TP.TransactionType[]> {
    const { name, value, date } = query;
    return this.model.findMany({
      where: {
        userId,
        ...(name && { name }),
        ...(value && { value }),
        ...(date && { date }),
      },
    });
  }
}
