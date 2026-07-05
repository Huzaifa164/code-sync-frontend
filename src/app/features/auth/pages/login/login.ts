import { Component, computed, signal } from '@angular/core';
import { MatAnchor } from "@angular/material/button";
import { Alert } from "../../components/alert/alert";
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthState } from '../../components/auth-state/auth-state';
import { RouterLink } from "@angular/router";
import { MatProgressSpinner } from "@angular/material/progress-spinner";

export enum LoginState {
  Default = 'default',
  Loading = 'loading',
  InvalidCredentials = 'invalid-credentials',
  AccountLocked = 'account-locked',
}

@Component({
  selector: 'app-login',
  imports: [AuthCard, AuthHeader, AuthState, Alert, MatAnchor, RouterLink, MatProgressSpinner],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  readonly LoginState = LoginState;
  state = signal(LoginState.Loading);

  isLoading = computed(() => this.state() === this.LoginState.Loading);
  showInvalidCredentials = computed(() => this.state() === this.LoginState.InvalidCredentials);
  showForm = computed(() => this.state() !== this.LoginState.AccountLocked);
}
