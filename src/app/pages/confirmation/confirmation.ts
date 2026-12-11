import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {SpendeSpeicher} from '../../service/spende-speicher';

@Component({
  imports: [
    RouterLink
  ],
  selector: 'app-confirmation',
  styleUrl: './confirmation.css',
  templateUrl: './confirmation.html',
})
export class Confirmation {
  speicher = inject(SpendeSpeicher);
}


//To Do: if uebergabe = true "Vielen Dank für Ihre Spende. Wir erwarten Sie an unserer Geschäftsstelle.
// else: Vielen Dank für Ihre Spende. Wir werden Ihre Kleidung bei Ihnen Zuhause abholen.
//Einbindung Daten aus SpendeSpeicher
