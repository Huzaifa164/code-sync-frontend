import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-auth-state',
  imports: [MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './auth-state.html',
  styleUrl: './auth-state.scss',
})
export class AuthState {
  icon = input.required<string>();
  title = input.required<string>();
  description = input.required<string>();

  primaryButtonText = input<string>();
  primaryButtonLink = input<string>();

  secondaryButtonText = input<string>();
  secondaryButtonLink = input<string>();
}
