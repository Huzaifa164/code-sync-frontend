import { Component } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";

@Component({
  selector: 'app-forgot-password',
  imports: [AuthCard, AuthHeader, AuthFooter],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {

}
