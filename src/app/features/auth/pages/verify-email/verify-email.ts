import { Component, signal } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";
import { AuthState } from "../../components/auth-state/auth-state";

export enum VerifyEmailState {
  Pending = 'pending',
  Verified = 'verified',
  Expired = 'expired',
  Invalid = 'invalid'
}

@Component({
  selector: 'app-verify-email',
  imports: [AuthCard, AuthHeader, AuthFooter, AuthState],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.scss',
})
export class VerifyEmail {
  readonly VerifyEmailState = VerifyEmailState;
  state = signal(VerifyEmailState.Invalid);
}
