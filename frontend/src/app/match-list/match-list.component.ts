import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatchService, Match } from '../services/match.service';

@Component({
  selector: 'app-match-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [MatchService],
  template: `
    <div class="match-list-container">
      <h1>Match Analytics</h1>
      <div class="matches" *ngIf="matches.length > 0">
        <div class="match-card" *ngFor="let match of matches" [routerLink]="['/matches', match.id]">
          <div class="match-header">
            <h3>{{ match.homeTeam }} vs {{ match.awayTeam }}</h3>
            <div class="score">{{ match.homeScore }} - {{ match.awayScore }}</div>
          </div>
          <div class="match-info">
            <p>Date: {{ match.date | date:'medium' }}</p>
            <p>Status: {{ match.status }}</p>
            <p>Players: {{ match.players.length || 0 }}</p>
            <p>Events: {{ match.events.length || 0 }}</p>
          </div>
        </div>
      </div>
      <div *ngIf="matches.length === 0" class="no-matches">
        <p>No matches available</p>
      </div>
      <div *ngIf="loading" class="loading">
        <p>Loading matches...</p>
      </div>
      <div *ngIf="error" class="error">
        <p>Error loading matches: {{ error }}</p>
      </div>
    </div>
  `,
  styles: [`
    .match-list-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 30px;
    }

    .matches {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .match-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      background: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .match-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }

    .match-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
    }

    .match-header h3 {
      margin: 0;
      color: #333;
      font-size: 1.2em;
    }

    .score {
      font-size: 1.5em;
      font-weight: bold;
      color: #007bff;
    }

    .match-info p {
      margin: 5px 0;
      color: #666;
      font-size: 0.9em;
    }

    .no-matches, .loading, .error {
      text-align: center;
      padding: 40px;
      color: #666;
    }

    .error {
      color: #dc3545;
    }
  `]
})
export class MatchListComponent implements OnInit {
  matches: Match[] = [];
  loading = true;
  error: string | null = null;

  constructor(private matchService: MatchService) {}

  ngOnInit() {
    this.loadMatches();
  }

  private loadMatches() {
    this.loading = true;
    this.error = null;
    
    this.matchService.getAllMatches().subscribe({
      next: (matches) => {
        this.matches = matches;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load matches';
        this.loading = false;
        console.error('Error loading matches:', err);
      }
    });
  }
}