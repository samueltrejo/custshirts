import { Routes } from '@angular/router';
import { EditorComponent } from './components/editor.component';
import { LandingComponent } from './components/landing.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'editor', component: EditorComponent },
  { path: '**', redirectTo: '' }
];
