import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {SpendeSpeicher} from '../../service/spende-speicher';
import {DatePipe} from '@angular/common';

@Component({
  imports: [
    RouterLink,
    DatePipe
  ],
  selector: 'app-confirmation',
  styleUrl: './confirmation.css',
  templateUrl: './confirmation.html',
})
export class Confirmation {
  speicher = inject(SpendeSpeicher);
}
