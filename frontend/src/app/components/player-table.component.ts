import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerStats } from '../services/match.service';

@Component({
  selector: 'app-player-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-container">
      <h3>Player Statistics</h3>
      <table class="player-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Team</th>
            <th>Position</th>
            <th>Goals</th>
            <th>Assists</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          @for (player of playerStats(); track player.id) {
            <tr>
              <td>{{ player.name }}</td>
              <td>{{ player.team }}</td>
              <td>{{ player.position }}</td>
              <td>{{ player.goals }}</td>
              <td>{{ player.assists }}</td>
              <td>{{ player.rating | number:'1.1-1' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table-container {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .player-table {
      width: 100%;
      border-collapse: collapse;
    }
    
    .player-table th,
    .player-table td {
      padding: 12px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    
    .player-table th {
      background: #f8f9fa;
      font-weight: bold;
    }
    
    .player-table tr:hover {
      background: #f5f5f5;
    }
    
    @media (max-width: 768px) {
      .player-table {
        font-size: 14px;
      }
      
      .player-table th,
      .player-table td {
        padding: 8px 4px;
      }
    }
  `]
})
export class PlayerTableComponent {
  playerStats = input.required<PlayerStats[]>();
}
