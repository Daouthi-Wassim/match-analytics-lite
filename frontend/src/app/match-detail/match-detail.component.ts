import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatchService, Match, PlayerStats, Event } from '../services/match.service';

@Component({
  selector: 'app-match-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="match-dashboard" *ngIf="match">
      <div class="match-header">
        <h1>Match Dashboard</h1>
        <div class="match-info">
          <h2>{{ match.homeTeam }} {{ match.homeScore }} - {{ match.awayScore }} {{ match.awayTeam }}</h2>
          <p>{{ match.date | date:'medium' }} | Status: {{ match.status }}</p>
        </div>
        <a routerLink="/matches" class="back-link">← Back to Matches</a>
      </div>

      <!-- Players Table -->
      <div class="section">
        <h3>Players Statistics</h3>
        <div class="table-container">
          <table class="players-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Team</th>
                <th>Position</th>
                <th>Goals</th>
                <th>Assists</th>
                <th>Form Rating</th>
                <th>Passes</th>
                <th>Tackles</th>
                <th>Shots</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let player of match.players" [class.home-team]="player.team === match.homeTeam">
                <td class="player-name">{{ player.name }}</td>
                <td>{{ player.team }}</td>
                <td>{{ player.position }}</td>
                <td class="stat-goals">{{ player.goals }}</td>
                <td class="stat-assists">{{ player.assists }}</td>
                <td class="stat-rating">{{ player.formRating | number:'1.1-1' }}</td>
                <td>{{ player.passes }}</td>
                <td>{{ player.tackles }}</td>
                <td>{{ player.shots }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Events Chart -->
      <div class="section">
        <h3>Events by Player</h3>
        <div class="chart-container">
          <div class="bar-chart">
            <div *ngFor="let playerEvent of playerEventCounts" class="bar-item">
              <div class="bar" [style.height.px]="playerEvent.count * 20">
                <span class="bar-value">{{ playerEvent.count }}</span>
              </div>
              <div class="bar-label">{{ playerEvent.playerName }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Event Timeline -->
      <div class="section">
        <h3>Event Timeline</h3>
        <div class="timeline">
          <div *ngFor="let event of sortedEvents" class="timeline-item" [class]="'event-' + event.type.toLowerCase()">
            <div class="timeline-minute">{{ event.minute }}'</div>
            <div class="timeline-content">
              <div class="event-type">{{ event.type }}</div>
              <div class="event-player">{{ event.playerName }}</div>
              <div class="event-description" *ngIf="event.description">{{ event.description }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div *ngIf="loading" class="loading">
      <p>Loading match data...</p>
    </div>

    <div *ngIf="error" class="error">
      <p>Error loading match: {{ error }}</p>
      <a routerLink="/matches">← Back to Matches</a>
    </div>
  `,
  styles: [`
    .match-dashboard {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .match-header {
      text-align: center;
      margin-bottom: 30px;
      position: relative;
    }

    .match-header h1 {
      color: #333;
      margin-bottom: 10px;
    }

    .match-info h2 {
      color: #007bff;
      margin: 10px 0;
    }

    .back-link {
      position: absolute;
      left: 0;
      top: 0;
      color: #007bff;
      text-decoration: none;
      padding: 10px;
    }

    .back-link:hover {
      text-decoration: underline;
    }

    .section {
      margin-bottom: 40px;
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .section h3 {
      color: #333;
      margin-bottom: 20px;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }

    /* Players Table */
    .table-container {
      overflow-x: auto;
    }

    .players-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 14px;
    }

    .players-table th,
    .players-table td {
      padding: 12px 8px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }

    .players-table th {
      background-color: #f8f9fa;
      font-weight: bold;
      color: #333;
    }

    .players-table tr:hover {
      background-color: #f5f5f5;
    }

    .home-team {
      background-color: #e3f2fd;
    }

    .player-name {
      font-weight: bold;
      color: #333;
    }

    .stat-goals {
      color: #28a745;
      font-weight: bold;
    }

    .stat-assists {
      color: #17a2b8;
      font-weight: bold;
    }

    .stat-rating {
      color: #ffc107;
      font-weight: bold;
    }

    /* Bar Chart */
    .chart-container {
      padding: 20px;
      background-color: #f8f9fa;
      border-radius: 8px;
    }

    .bar-chart {
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      height: 200px;
      gap: 10px;
    }

    .bar-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      max-width: 100px;
    }

    .bar {
      background: linear-gradient(to top, #007bff, #0056b3);
      width: 40px;
      min-height: 20px;
      border-radius: 4px 4px 0 0;
      position: relative;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 12px;
    }

    .bar-value {
      margin-top: 5px;
    }

    .bar-label {
      margin-top: 10px;
      font-size: 12px;
      text-align: center;
      color: #333;
      word-break: break-word;
    }

    /* Timeline */
    .timeline {
      max-height: 400px;
      overflow-y: auto;
    }

    .timeline-item {
      display: flex;
      align-items: center;
      padding: 15px;
      border-left: 4px solid #ddd;
      margin-bottom: 10px;
      background-color: #f8f9fa;
      border-radius: 0 8px 8px 0;
    }

    .timeline-item.event-goal {
      border-left-color: #28a745;
      background-color: #d4edda;
    }

    .timeline-item.event-shot {
      border-left-color: #ffc107;
      background-color: #fff3cd;
    }

    .timeline-item.event-tackle {
      border-left-color: #dc3545;
      background-color: #f8d7da;
    }

    .timeline-minute {
      font-weight: bold;
      color: #007bff;
      min-width: 40px;
      margin-right: 15px;
    }

    .timeline-content {
      flex: 1;
    }

    .event-type {
      font-weight: bold;
      color: #333;
      text-transform: uppercase;
      font-size: 14px;
    }

    .event-player {
      color: #666;
      margin: 5px 0;
    }

    .event-description {
      color: #888;
      font-size: 12px;
      font-style: italic;
    }

    .loading, .error {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    .error {
      color: #dc3545;
    }

    .error a {
      color: #007bff;
      text-decoration: none;
    }

    .error a:hover {
      text-decoration: underline;
    }
  `]
})
export class MatchDetailComponent implements OnInit {
  match: Match | null = null;
  loading = true;
  error: string | null = null;
  playerEventCounts: { playerName: string; count: number }[] = [];
  sortedEvents: Event[] = [];

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchService
  ) {}

  ngOnInit() {
    this.loadMatch();
  }

  private loadMatch() {
    this.loading = true;
    this.error = null;

    // For now, we'll load the single match as per requirements
    this.matchService.getMatch().subscribe({
      next: (match) => {
        this.match = match;
        this.processMatchData();
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load match';
        this.loading = false;
        console.error('Error loading match:', err);
      }
    });
  }

  private processMatchData() {
    if (!this.match) return;

    // Sort events by minute
    this.sortedEvents = [...this.match.events].sort((a, b) => a.minute - b.minute);

    // Calculate event counts per player for chart
    const eventCounts = new Map<string, number>();
    this.match.events.forEach(event => {
      const count = eventCounts.get(event.playerName) || 0;
      eventCounts.set(event.playerName, count + 1);
    });

    this.playerEventCounts = Array.from(eventCounts.entries())
      .map(([playerName, count]) => ({ playerName, count }))
      .sort((a, b) => b.count - a.count);
  }
}