import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  matchDate: string;
  homeScore: number;
  awayScore: number;
  status: string;
  players: Player[];
  events: Event[];
}

export interface Player {
  id: number;
  name: string;
  team: string;
  position: string;
  jerseyNumber: number;
}

export interface Event {
  id: number;
  eventType: string;
  timestamp: number;
  xCoordinate: number;
  yCoordinate: number;
  player: Player;
}

export interface PlayerStats {
  id: number;
  name: string;
  team: string;
  position: string;
  goals: number;
  assists: number;
  rating: number;
}

@Injectable({ providedIn: 'root' })
export class MatchService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api';

  getMatch(): Observable<Match> {
    return this.http.get<Match>(`${this.baseUrl}/match`);
  }

  getPlayerStats(playerId: number): Observable<PlayerStats> {
    return this.http.get<PlayerStats>(`${this.baseUrl}/player/${playerId}`);
  }

  createEvent(event: Partial<Event>): Observable<Event> {
    return this.http.post<Event>(`${this.baseUrl}/event`, event);
  }
}
