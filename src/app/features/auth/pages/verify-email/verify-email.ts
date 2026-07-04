import { Component } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";

@Component({
  selector: 'app-verify-email',
  imports: [AuthCard, AuthHeader, AuthFooter],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.scss',
})
export class VerifyEmail {

}
