import { Component } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";

@Component({
  selector: 'app-reset-password-success',
  imports: [AuthCard, AuthHeader, AuthFooter],
  templateUrl: './reset-password-success.html',
  styleUrl: './reset-password-success.scss',
})
export class ResetPasswordSuccess {

}
