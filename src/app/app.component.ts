import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,           // Indique que c'est un composant autonome
  imports: [CommonModule],     // Importe les directives comme *ngIf, *ngFor
  template: `<h1>Gestion Hôtelière</h1>`,
  styles: []
})
export class AppComponent { }
