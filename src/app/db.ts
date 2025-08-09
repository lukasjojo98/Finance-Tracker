import Dexie, { Table } from 'dexie';

export interface FinanceList {
  id?: number;
  title: string;
}

export interface FinanceItem {
  id?: number;
  financeListId: number;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export class FinanceDB extends Dexie {
  financeLists!: Table<FinanceList, number>;
  financeItems!: Table<FinanceItem, number>;

  constructor() {
    super('financeAppDB');

    this.version(1).stores({
      financeLists: '++id',
    });
  }
}

export class FinanceItem {
  id?: number;
  financeListId: number;
  amount: number;
  category: string;
  description: string;
  date: string;

  constructor(
    financeListId: number,
    amount: number,
    category: string,
    description: string,
    date: string,
    id?: number
  ) {
    this.financeListId = financeListId;
    this.amount = amount;
    this.category = category;
    this.description = description;
    this.date = date;
    if (id !== undefined) {
      this.id = id;
    }
  }
}

export const db = new FinanceDB();