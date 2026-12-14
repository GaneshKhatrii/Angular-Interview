import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Common {
  // sibling components communication
  selectedEmployee = new BehaviorSubject<string>('');
  updateSelectedEmployee(emp: string) {
    this.selectedEmployee.next(emp);
  }
}
