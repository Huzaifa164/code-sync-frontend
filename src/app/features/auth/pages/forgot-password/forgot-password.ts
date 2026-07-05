import { Component, computed, signal } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";
import { AuthState } from "../../components/auth-state/auth-state";
import { Alert } from "../../components/alert/alert";
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import { MatAnchor } from "@angular/material/button";

export enum ForgotPasswordState {
  Default = 'default',
  Loading = 'loading',
  UserNotFound = 'user-not-found',
  EmailSent = 'email-sent',
}

@Component({
  selector: 'app-forgot-password',
  imports: [AuthCard, AuthHeader, AuthFooter, AuthState, Alert, MatProgressSpinner, MatAnchor],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
  readonly ForgotPasswordState = ForgotPasswordState;
  state = signal(ForgotPasswordState.Default);

  showUserNotFound = computed(() => this.state() === this.ForgotPasswordState.UserNotFound);
  showForm = computed(() => this.state() !== this.ForgotPasswordState.EmailSent);
  isLoading = computed(() => this.state() === ForgotPasswordState.Loading);
}
