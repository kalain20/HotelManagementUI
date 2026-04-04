import '@angular/compiler'; // <-- AJOUTER CETTE LIGNE EN PREMIER
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import 'zone.js'; // Indispensable pour la détection de changements

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));
