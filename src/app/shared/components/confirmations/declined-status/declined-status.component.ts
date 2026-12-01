import { Component } from '@angular/core';
import { MODEL_04_INFO } from '../../../../constants/m04-info';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly content = MODEL_04_INFO.rsvp.responded.declined;
}
