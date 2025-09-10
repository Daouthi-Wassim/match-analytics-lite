export interface Match {
  id: number;
  date: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  players: Player[];
  events: Event[];
}

export interface Player {
  id: number;
  name: string;
  team: string;
  position: string;
}

export interface Event {
  id?: number;
  minute: number;
  type: string;
  playerId: number;
  meta: {
    assistId?: number;
    onTarget?: boolean;
  };
}
