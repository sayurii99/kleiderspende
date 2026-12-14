import {Component, signal, inject} from '@angular/core';
import {Spende} from '../../models/spende';
import {FormsModule} from '@angular/forms';
import {JsonPipe} from '@angular/common'; //Textfelder testen
import {SpendeSpeicher} from '../../service/spende-speicher';
import {Router} from '@angular/router';
import {DatePipe} from '@angular/common';

@Component({
  imports: [FormsModule, JsonPipe],
  selector: 'app-registration',
  styleUrl: './registration.css',
  templateUrl: './registration.html',
})

export class Registration {
  spende = new Spende();
  krisengebiete = ["Ukraine", "Nahost", "Sudan", "Myanmar"];
  kleiderarten = ["Hüte", "Oberteile", "Hosen", "Socken", "Schuhe", "sonstiges Zubehör"];
  kleiderartTouched = false;
  speicher = inject(SpendeSpeicher);
  router = inject(Router);

  //Ankreuzfelder Wertübergabe

  kleiderartAendern(art: string, angekreuzt: boolean) {
    //Ankreuzfeld touched
    this.kleiderartTouched = true;
    if (angekreuzt) {
      //Kleiderart wird ans Ende der Liste gesetzt
      this.spende.kleiderart.push(art);
    } else {
      //neue Liste wird erstellt, in der alle Einträge außer die abgewählte Art stehen,bisherige Liste wird ersetzt
      this.spende.kleiderart = this.spende.kleiderart.filter((a) => a !== art);
    }
  }

  //Formular absenden
  absenden() {
    console.log(this.spende);
    this.speicher.abgeschickteSpende = this.spende;
    this.speicher.uebermittlungszeitpunkt = new Date();
    this.router.navigate(["/confirmation"]);
    console.log(this.speicher.abgeschickteSpende);

  }

  protected readonly length = length;
}
