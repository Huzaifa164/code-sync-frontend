import { Component, computed, signal } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";
import { AuthState } from "../../components/auth-state/auth-state";
import { Alert } from "../../components/alert/alert";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatAnchor } from "@angular/material/button";

export enum RegisterState {
  Default = 'default',
  Loading = 'loading',
  EmailExists = 'email-exists',
  Success = 'success'
}

@Component({
  selector: 'app-register',
  imports: [AuthCard, AuthHeader, AuthFooter, AuthState, Alert, MatProgressSpinnerModule, MatAnchor],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  readonly RegisterState = RegisterState;
  state = signal(RegisterState.Default);

  showEmailExists = computed(() => this.state() === this.RegisterState.EmailExists);
  showForm = computed(() => this.state() !== this.RegisterState.Success);
  isLoading = computed(() => this.state() === this.RegisterState.Loading);
}
