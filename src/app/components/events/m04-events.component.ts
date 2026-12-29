import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import Dress01Icon from '@hugeicons/core-free-icons/Dress01Icon';
import DrinkIcon from '@hugeicons/core-free-icons/DrinkIcon';
import Suit01Icon from '@hugeicons/core-free-icons/Suit01Icon';
import { MODEL_04_ASSETS } from '../../constants/assets/m04.constant';
import { MODEL_04_INFO } from '../../constants/copy/m04.constant';
import { MODEL_04_IDENTITY } from '../../constants/identity/m04.constant';
import {
  MODEL_04_TIMELINE_ICONS,
  type Model04TimelineIcon,
} from '../../constants/icons/m04-timeline-icons.constant';

@Component({
  selector: 'app-m04-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m04-events.component.html',
})
export class M04EventsComponent {
  readonly reception = MODEL_04_IDENTITY.reception;
  readonly mapsCta = MODEL_04_INFO.reception.mapsCta;
  readonly timelineTitle = MODEL_04_INFO.timeline.title;
  readonly timeline = MODEL_04_IDENTITY.timeline.map((item) => ({
    time: item.time,
    icon: item.icon,
    side: item.side,
    label: MODEL_04_INFO.timeline.labels[item.icon],
  }));
  readonly dressCode = MODEL_04_INFO.dressCode;
  readonly assets = MODEL_04_ASSETS;
  readonly DrinkIcon = DrinkIcon;
  readonly SuitIcon = Suit01Icon;
  readonly DressIcon = Dress01Icon;
  readonly timelineIcons = MODEL_04_TIMELINE_ICONS;

  timelineIcon(icon: Model04TimelineIcon) {
    return this.timelineIcons[icon];
  }
}
