import { Component } from '@angular/core';
import { FinanceListComponent } from '../finance-list/finance-list.component';

@Component({
  selector: 'app-main-view',
  standalone: true,
  imports: [FinanceListComponent],
  templateUrl: './main-view.component.html',
  styleUrl: './main-view.component.css'
})
export class MainViewComponent {

}
