import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  viewChild,
  ViewChild,
} from '@angular/core';
import { Common } from '../../../../core/services/common/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordMatchValidator } from '../../../../core/validators/passwordMatchValidator';

@Component({
  selector: 'app-test2',
  imports: [ReactiveFormsModule],
  templateUrl: './test2.html',
  styleUrl: './test2.scss',
})
export class Test2 implements OnInit {
  private fb = inject(FormBuilder);
  registerForm!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm(): void {
    this.registerForm = this.fb.group(
      {
        userName: ['', [Validators.required, Validators.pattern('^[a-zA-Z\\s]*$')]],
        mobileNumber: [
          '',
          [
            Validators.required,
            Validators.pattern('^[0-9]*$'),
            Validators.minLength(10),
            Validators.maxLength(10),
          ],
        ],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: [''],
      },
      { validators: passwordMatchValidator },
    );
  }

  onRegister() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    console.log(this.registerForm.value);
  }

  showErrors(property: string): string | null {
    const control = this.registerForm.get(property);

    if (control && control.invalid && (control?.dirty || control?.touched)) {
      const errors = control?.errors || {};
      const error = Object.keys(errors)[0];
      switch (error) {
        case 'required':
          return 'This field is required';
        case 'email':
          return 'Enter valid email id';
        case 'pattern':
          switch (property) {
            case 'userName':
              return 'Enter alphabets only';
            case 'mobileNumber':
              return 'Enter valid numbers only';
          }
          break;
        case 'minlength':
          switch (property) {
            case 'mobileNumber':
              return 'Mobile number should be atleast 10 chars';
            case 'password':
              return 'Password must be atleast 6 chars';
          }
          break;
        case 'maxlength':
          switch (property) {
            case 'mobileNumber':
              return 'Mobile number should not exceed 10 chars';
          }
      }
    }

    if (property === 'confirmPassword' && this.registerForm.errors?.['passwordMissmatch']) {
      return 'Password did not match';
    }
    return null;
  }
}
