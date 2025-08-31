import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/matches', pathMatch: 'full' },
  { path: 'matches', loadComponent: () => import('./match-list/match-list.component').then(m => m.MatchListComponent) },
  { path: 'matches/:id', loadComponent: () => import('./match-detail/match-detail.component').then(m => m.MatchDetailComponent) }
];
