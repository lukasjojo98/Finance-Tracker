import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { FloatLabelType, MatFormFieldModule } from '@angular/material/form-field';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { StorageService } from '../../services/storage.service';
import { FinanceItem } from '../../db';


@Component({
  selector: 'app-side-card',
  providers: [provideNativeDateAdapter()],
  standalone: true,
  imports: [MatCardModule, CommonModule, MatButtonModule, MatTabsModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule],
  templateUrl: './side-card.component.html',
  styleUrl: './side-card.component.css'
})
export class SideCardComponent {

  constructor(private storageService: StorageService) {}

  readonly floatLabelControl = new FormControl('auto' as FloatLabelType);

  protected readonly floatLabel = toSignal(
    this.floatLabelControl.valueChanges.pipe(map(v => v || 'auto')),
    {initialValue: 'auto'},
  );

  onAdd(amount: string, category: string, description: string, date: string): void {
    // let financeItem: FinanceItem = new FinanceItem();
    this.storageService.addFinanceItem({
      amount: parseInt(amount),
      category: category,
      description: description,
      date: date
    });
    console.log('Betrag:', amount);
    console.log('Kategorie:', category);
    console.log('Beschreibung:', description);
    console.log('Datum:', date);
  }
}
