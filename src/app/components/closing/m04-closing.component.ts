import { Component } from '@angular/core';
import { MODEL_04_ASSETS } from '../../constants/assets/m04.constant';
import { MODEL_04_INFO } from '../../constants/copy/m04.constant';
import { MODEL_04_IDENTITY } from '../../constants/identity/m04.constant';

@Component({
  selector: 'app-m04-closing',
  standalone: true,
  templateUrl: './m04-closing.component.html',
})
export class M04ClosingComponent {
  readonly closing = MODEL_04_INFO.closing;
  readonly photoAlt = MODEL_04_IDENTITY.closing.photoAlt;
  readonly photo = MODEL_04_ASSETS.images.closing;
}
