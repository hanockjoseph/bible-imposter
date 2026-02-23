import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-voting',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="voting-container">
      <header>
        <h1>Who is the Imposter?</h1>
        <p>Tap a player to vote them out.</p>
      </header>

      <div class="player-grid">
        <button 
          *ngFor="let player of gameService.players()" 
          class="player-card"
          (click)="vote(player.id)"
        >
          <div class="avatar">{{ player.name.charAt(0).toUpperCase() }}</div>
          <span class="name">{{ player.name }}</span>
        </button>
      </div>
    </div>
  `,
    styles: [`
    .voting-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    header {
      text-align: center;
      margin-bottom: 20px;
    }

    .player-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
    }

    .player-card {
      background: var(--color-card-bg);
      border: 2px solid transparent;
      border-radius: 12px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 0 4px 8px var(--color-shadow);
      transition: all 0.2s;

      &:hover {
        border-color: var(--color-gold);
        transform: translateY(-2px);
      }

      .avatar {
        width: 60px;
        height: 60px;
        background-color: var(--color-gold);
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 1.5rem;
        font-weight: bold;
        color: #2C3E50;
        margin-bottom: 10px;
      }

      .name {
        font-size: 1.1rem;
        font-weight: 500;
      }
    }
  `]
})
export class VotingComponent {
    gameService = inject(GameService);
    router = inject(Router);

    vote(playerId: number) {
        if (confirm('Are you sure you want to vote for this player?')) {
            this.gameService.votePlayer(playerId);
            this.router.navigate(['/results']);
        }
    }
}
