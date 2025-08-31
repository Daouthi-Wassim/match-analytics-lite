import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  date: string; // Match what backend actually returns
  homeScore: number;
  awayScore: number;
  status: string;
  players: PlayerStats[];
  events: Event[];
}

export interface PlayerStats {
  id: number;
  name: string;
  position: string;
  team: string;
  jerseyNumber?: number;
  rating: number;
  formRating: number;
  goals: number;
  assists: number;
  passes: number;
  tackles: number;
  shots: number;
}

export interface Event {
  id: number;
  type: string;
  minute: number;
  description?: string;
  positionX?: number;
  positionY?: number;
  timestamp: string;
  meta?: string;
  playerId: number;
  playerName: string;
}

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  private apiUrl = 'http://localhost:8082/api';  // Direct URL for development

  constructor(private http: HttpClient) { }

  getMatch(): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/match`).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  getPlayerStats(playerId: number): Observable<PlayerStats> {
    return this.http.get<PlayerStats>(`${this.apiUrl}/player/${playerId}`).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  addEvent(event: Partial<Event>): Observable<Event> {
    return this.http.post<Event>(`${this.apiUrl}/event`, event).pipe(
      catchError(this.handleError)
    );
  }

  getAllMatches(): Observable<Match[]> {
    return this.http.get<Match[]>(`${this.apiUrl}/matches`).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.status === 400) {
        errorMessage = 'Invalid request data. Please check your input.';
        if (error.error?.message) {
          errorMessage = error.error.message;
        }
      } else if (error.status === 404) {
        errorMessage = 'The requested resource was not found.';
      } else if (error.status === 500) {
        errorMessage = 'A server error occurred. Please try again later.';
      } else {
        errorMessage = `Server Error: ${error.status} - ${error.message}`;
      }
      console.error('Full error details:', {
        status: error.status,
        statusText: error.statusText,
        url: error.url,
        error: error.error
      });
    }
    
    console.error('MatchService Error:', errorMessage);
    return throwError(() => ({ message: errorMessage, status: error.status }));
  }

  deleteMatch(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/matches/${id}`).pipe(
      catchError(this.handleError)
    );
  }
}