import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService, Match, PlayerStats } from '../services/match.service';
import { PlayerTableComponent } from './player-table.component';
import { PlayerChartComponent } from './player-chart.component';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-match-dashboard',
  standalone: true,
  imports: [CommonModule, PlayerTableComponent, PlayerChartComponent],
  template: `
    <div class="dashboard-container">
      <h1>Match Dashboard</h1>
      
      @if (loading()) {
        <div class="loading">Loading match data...</div>
      }
      
      @if (error()) {
        <div class="error">{{ error() }}</div>
      }
      
      @if (matchData() && !loading()) {
        <div class="match-info">
          <h2>{{ matchData()!.homeTeam }} {{ matchData()!.homeScore }} - {{ matchData()!.awayScore }} {{ matchData()!.awayTeam }}</h2>
          <p>{{ matchData()!.matchDate | date:'medium' }}</p>
        </div>
        
        <div class="dashboard-content">
          <app-player-table [playerStats]="playerStats()" />
          <app-player-chart [playerStats]="playerStats()" />
        </div>
      }
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .match-info {
      text-align: center;
      margin-bottom: 30px;
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
    }
    
    .dashboard-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    
    @media (max-width: 768px) {
      .dashboard-content {
        grid-template-columns: 1fr;
      }
    }
    
    .loading, .error {
      text-align: center;
      padding: 20px;
    }
    
    .error {
      color: red;
      background: #ffe6e6;
      border-radius: 4px;
    }
  `]
})
export class MatchDashboardComponent implements OnInit {
  private matchService = inject(MatchService);
  
  matchData = signal<Match | null>(null);
  playerStats = signal<PlayerStats[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadMatchData();
  }

  private loadMatchData() {
    this.matchService.getMatch().subscribe({
      next: (match) => {
        this.matchData.set(match);
        this.loadPlayerStats(match.players);
      },
      error: (err) => {
        this.error.set('Failed to load match data');
        this.loading.set(false);
      }
    });
  }

  private loadPlayerStats(players: any[]) {
    const requests = players.map(player => 
      this.matchService.getPlayerStats(player.id)
    );

    forkJoin(requests).subscribe({
      next: (stats) => {
        this.playerStats.set(stats);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load player statistics');
        this.loading.set(false);
      }
    });
  }
}
