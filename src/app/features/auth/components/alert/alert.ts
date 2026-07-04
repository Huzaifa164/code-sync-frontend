import { Component, input } from '@angular/core';

export type AlertType =
  | 'success'
  | 'error'
  | 'warning'
  | 'info';

@Component({
  selector: 'app-alert',
  imports: [],
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
})
export class Alert {
  type = input<AlertType>('info');
}
