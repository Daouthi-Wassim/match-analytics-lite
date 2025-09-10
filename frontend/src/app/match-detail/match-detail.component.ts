import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatchService } from '../services/match.service';
import { Match, Player, Event } from '../models/match.model';

import { FilterPipe } from '../pipes/filter.pipe';

@Component({
  selector: 'app-match-detail',
  standalone: true,
  templateUrl: './match-detail.component.html',
  styleUrls: ['./match-detail.component.css'],
  imports: [CommonModule, FilterPipe]
})
export class MatchDetailComponent implements OnInit {
  match: Match | null = null;
  loading = true;
  error: string | null = null;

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

    this.matchService.getMatch().subscribe({
      next: (match) => {
        this.match = match;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Unable to load match data. Please try again later.';
        this.loading = false;
        console.error('Error loading match:', err);
      }
    });
  }

  getPlayerName(playerId: number | undefined): string {
    if (!this.match || !playerId) return '';
    const player = this.match.players?.find(p => p.id === playerId);
    return player?.name || 'Unknown';
  }

  getEventIcon(type: string | undefined): string {
    if (!type) return '•';
    switch (type.toUpperCase()) {
      case 'GOAL': return '⚽';
      case 'SHOT': return '🎯';
      case 'TACKLE': return '👟';
      default: return '•';
    }
  }

  getTeamEvents(team: string, type: string): Event[] {
    if (!this.match?.players || !this.match?.events) return [];
    const teamPlayers = this.match.players.filter(p => p.team === team).map(p => p.id);
    return this.match.events.filter(e => 
      e.playerId && teamPlayers.includes(e.playerId) && 
      e.type && e.type.toUpperCase() === type.toUpperCase()
    );
  }
}
