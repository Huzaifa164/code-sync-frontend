import { Component, computed, signal } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthState } from "../../components/auth-state/auth-state";
import { MatAnchor } from "@angular/material/button";
import { MatProgressSpinner } from "@angular/material/progress-spinner";

export enum ResetPasswordState {
  Default = 'default',
  Loading = 'loading',
  Success = 'success',
  InvalidToken = 'invalid-token',
  ExpiredToken = 'expired-token',
}

@Component({
  selector: 'app-reset-password',
  imports: [AuthCard, AuthHeader, AuthState, MatAnchor, MatProgressSpinner],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
})
export class ResetPassword {
  readonly ResetPasswordState = ResetPasswordState;
  state = signal(ResetPasswordState.Default);

  showForm = computed(() => this.state() !== this.ResetPasswordState.Success && this.state() !== this.ResetPasswordState.InvalidToken && this.state() !== this.ResetPasswordState.ExpiredToken);

  isLoading = computed(() => this.state() === ResetPasswordState.Loading);
}
