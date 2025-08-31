import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerStats } from '../services/match.service';

@Component({
  selector: 'app-player-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="chart-container">
      <h3>Goals & Assists per Player</h3>
      <div class="simple-chart">
        @for (player of playerStats(); track player.id) {
          <div class="player-bar">
            <div class="player-name">{{ player.name }}</div>
            <div class="bars">
              <div class="bar goals" [style.width.%]="getBarWidth(player.goals, maxGoals())" 
                   [title]="'Goals: ' + player.goals">
                Goals: {{ player.goals }}
              </div>
              <div class="bar assists" [style.width.%]="getBarWidth(player.assists, maxAssists())"
                   [title]="'Assists: ' + player.assists">
                Assists: {{ player.assists }}
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .chart-container {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .simple-chart {
      margin-top: 15px;
    }
    
    .player-bar {
      margin-bottom: 15px;
    }
    
    .player-name {
      font-weight: bold;
      margin-bottom: 5px;
      font-size: 14px;
    }
    
    .bars {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    
    .bar {
      height: 25px;
      line-height: 25px;
      padding: 0 8px;
      color: white;
      font-size: 12px;
      border-radius: 3px;
      min-width: 60px;
    }
    
    .bar.goals {
      background: #54a3ff;
    }
    
    .bar.assists {
      background: #ff6384;
    }
  `]
})
export class PlayerChartComponent {
  playerStats = input.required<PlayerStats[]>();

  maxGoals() {
    const stats = this.playerStats();
    return Math.max(...stats.map(p => p.goals), 1);
  }

  maxAssists() {
    const stats = this.playerStats();
    return Math.max(...stats.map(p => p.assists), 1);
  }

  getBarWidth(value: number, maxValue: number): number {
    return maxValue > 0 ? (value / maxValue) * 100 : 0;
  }
}
