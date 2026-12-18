import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-can-deactivate-guard-comp',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './can-deactivate-guard-comp.html',
  styleUrl: './can-deactivate-guard-comp.scss',
})
export class CanDeactivateGuardComp implements OnInit {
  employeeForm!: FormGroup;

  private fb = inject(FormBuilder);
  isSaved = signal<boolean>(false);

  ngOnInit(): void {
    this.buildForm();

    this.employeeForm.valueChanges.subscribe(() => this.isSaved.set(false));
  }

  buildForm(): void {
    this.employeeForm = this.fb.group({
      empName: [''],
    });
  }

  canDeactivate() {
    return this.employeeForm.pristine || this.isSaved();
  }

  submit(): void {
    this.isSaved.set(true);
  }
}
