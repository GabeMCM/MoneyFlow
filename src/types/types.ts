import { User } from "@prisma/client";
import { Expense } from "@prisma/client";
import { Transaction } from "@prisma/client";

// Define tipos para os modelos do Prisma
export type UserType = User;
export type ExpensesType = Expense;
export type TransactionType = Transaction;
