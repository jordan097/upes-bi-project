import { Routes } from '@angular/router';
import { Etudiants } from './features/etudiants/etudiants';
import { Enseignants } from './features/enseignants/enseignants';
import { Finances } from './features/finances/finances';
import { Salles } from './features/salles/salles';
import { Notes } from './features/notes/notes';
import { Profil } from './features/profil/profil';

export const routes: Routes = [
  { path: '', redirectTo: 'etudiants', pathMatch: 'full' },
  { path: 'etudiants', component: Etudiants },
  { path: 'etudiants/:id', component: Profil },
  { path: 'enseignants', component: Enseignants },
  { path: 'finances', component: Finances },
  { path: 'salles', component: Salles },
  { path: 'notes', component: Notes },
];