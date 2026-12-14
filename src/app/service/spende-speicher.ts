import {Service} from '@angular/core';
import {Spende} from '../models/spende';

@Service()
export class SpendeSpeicher {
  abgeschickteSpende: Spende | null = null;
  uebermittlungszeitpunkt: Date | null = null;
}
