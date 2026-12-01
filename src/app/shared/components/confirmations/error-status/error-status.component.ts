import { Component } from '@angular/core';
import { MODEL_04_INFO } from '../../../../constants/m04-info';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  readonly content = MODEL_04_INFO.rsvp.responded.error;
}
