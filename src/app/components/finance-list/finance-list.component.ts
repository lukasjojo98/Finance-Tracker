import { Component, Input, OnInit } from '@angular/core';
import { db, FinanceItem, FinanceList } from '../../db';
import { CommonModule } from '@angular/common';
import { liveQuery } from 'dexie';


@Component({
  selector: 'app-finance-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './finance-list.component.html',
})
export class FinanceListComponent implements OnInit {

  @Input()
  financeList!: FinanceList;

  todoItems$ = liveQuery(
    () => this.listTodoItems()
  ); 

  financeItems: FinanceItem[] = [];

  constructor() {}

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  async listTodoItems() {
      return await db.financeItems
        .where({
          todoListId: this.financeList.id,
        })
        .toArray();
    }

  async addItem() {
    await db.financeItems.add({
      title: this.itemName,
      todoListId: this.financeList.id,
    });
  }
    itemName = 'My new item';
}
