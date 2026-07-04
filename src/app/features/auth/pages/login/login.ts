import { Component } from '@angular/core';
import { AuthCard } from "../../components/auth-card/auth-card";
import { AuthHeader } from "../../components/auth-header/auth-header";
import { RouterLink } from "@angular/router";
import { AuthFooter } from "../../components/auth-footer/auth-footer";

@Component({
  selector: 'app-login',
  imports: [AuthCard, AuthHeader, RouterLink, AuthFooter],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

}
