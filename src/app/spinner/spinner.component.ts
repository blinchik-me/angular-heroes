import { Component } from '@angular/core';
import { animate, AnimationEvent, keyframes, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-spinner',
  standalone: true,
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [style({ opacity: 0, transform: 'translateY(4px)' }), animate('180ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))]),
    ]),
    trigger('spin', [
      transition(':enter', [
        animate(
          '900ms linear',
          keyframes([style({ transform: 'rotate(0deg)', offset: 0 }), style({ transform: 'rotate(360deg)', offset: 1 })]),
        ),
      ]),
      transition('* => *', [
        animate(
          '900ms linear',
          keyframes([style({ transform: 'rotate(0deg)', offset: 0 }), style({ transform: 'rotate(360deg)', offset: 1 })]),
        ),
      ]),
    ]),
  ],
})
export class SpinnerComponent {
  spinTick = 1;

  onSpinDone(_e: AnimationEvent) {
    this.spinTick++;
  }
}

