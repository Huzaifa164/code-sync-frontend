import { Component, computed, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-password-field',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  templateUrl: './password-field.html',
  styleUrl: './password-field.scss',
})
export class PasswordField {
  control = input.required<FormControl>();
  label = input('Password');
  placeholder = input('');
  autocomplete = input('current-password');
  hint = input('');
  required = input(false);

  readonly hidePassword = signal(true);
  readonly inputType = computed(() => this.hidePassword() ? 'password' : 'text');

  togglePasswordVisibility(): void {
    this.hidePassword.update(value => !value);
  }

  getErrorMessage(): string {
    const control = this.control();
    if(!control.errors || !control.touched) {
      return '';
    }
    if(control.hasError('required')) {
      return `${this.label()} is required`;
    }
    if(control.hasError('minLength')) {
      const error = control.getError('minlength');
      return `Minimum ${error.requiredLength} characters required`;
    }
    if(control.hasError('maxLength')) {
      const error = control.getError('maxLength');
      return `Maximum ${error.requiredLength} characters allowed`;
    }
    if(control.hasError('passwordStrength')) {
      return 'Password is too weak';
    }
    if(control.hasError('passwordMismatch')) {
      return 'Password do not match';
    }
    return 'Invalid password';
  }
}
