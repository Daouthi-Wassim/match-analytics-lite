import { Routes } from '@angular/router';
import { MatchDetailComponent } from './match-detail/match-detail.component';

export const routes: Routes = [
  { path: '', redirectTo: '/match', pathMatch: 'full' },
  { path: 'match', component: MatchDetailComponent }
];
