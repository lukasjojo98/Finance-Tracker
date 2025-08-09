import { Injectable } from '@angular/core';
import { FinanceItem, FinanceList, db } from '../db';
import { liveQuery } from 'dexie';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  todoLists$ = liveQuery(() => db.financeLists.toArray());
  listName = 'My new list';


  constructor() { }

  async addFinanceItem(item: Omit<FinanceItem, 'id' | 'financeListId'>): Promise<number> {
    let financeList: FinanceList | undefined = await db.financeLists.limit(1).first();

    if(!financeList) {
      const newListId = await db.financeLists.add({
        title: 'Standard Liste'
      });
      financeList = { id: newListId, title: 'Standard Liste'};
    }

    const newItemId = await db.financeItems.add({
      ...item,
      financeListId: financeList.id!
    });

    return newItemId;
  }

  async addNewFinanceList() {
    await db.financeLists.add({
          title: this.listName,
        });
  }

  identifyList(index: number, list: FinanceList) {
    return `${list.id}${list.title}`;
  }
}
