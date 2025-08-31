import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchDashboardComponent } from './components/match-dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatchDashboardComponent],
  template: `
    <div class="app-container">
      <app-match-dashboard />
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: #f0f2f5;
    }
  `]
})
export class AppComponent {
  title = 'match-analytics-lite';
}
