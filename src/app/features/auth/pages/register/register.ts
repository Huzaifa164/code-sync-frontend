import { Component } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { AuthFooter } from "../../components/auth-footer/auth-footer";

@Component({
  selector: 'app-register',
  imports: [AuthCard, AuthHeader, AuthFooter],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

}
