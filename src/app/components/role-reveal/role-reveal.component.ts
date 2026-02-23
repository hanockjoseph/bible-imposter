import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService, Player } from '../../services/game.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-role-reveal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="reveal-container">
      <div class="card status-card">
        <h2>{{ showStartingPlayer ? 'Game Starting!' : 'Pass to ' + currentPlayer().name }}</h2>
        <p *ngIf="!isRevealing && !showStartingPlayer">Keep your role secret!</p>
      </div>

      <div class="role-reveal-area" [class.revealed]="isRevealing || showStartingPlayer">
        <div *ngIf="showStartingPlayer" class="starting-player-info">
            <h3>Player to Start:</h3>
            <div class="starting-player-name">{{ getStartingPlayerName() }}</div>
            <p>This player will start the discussion first.</p>
            <button class="btn-primary" (click)="startDateGame()">Start Discussion</button>
        </div>

        <div *ngIf="!isRevealing && !showStartingPlayer; else roleContent" class="tap-area" (click)="showRole()">
          <span class="lock-icon">🔒</span>
          <p>Tap to reveal role</p>
        </div>
        
        <ng-template #roleContent>
            @if(!showStartingPlayer){
          <div class="role-content">
            <h3 *ngIf="currentPlayer()?.role === 'imposter'" class="imposter-text">YOU ARE THE IMPOSTER</h3>
            <h3 *ngIf="currentPlayer()?.role === 'citizen'" class="citizen-text">YOU ARE A CITIZEN</h3>
            
<div class="word-display">
              <p>The word is:</p>
              <h1>{{ currentPlayer().role === 'imposter' ? '???' : gameService.currentWord() }}</h1>
            </div>

            <button class="btn-primary" (click)="nextPlayer()">
              {{ isLastPlayer() ? 'See Starting Player' : 'Pass to Next Player' }}
            </button>
            
          </div>
            }
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .reveal-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      justify-content: center;
      gap: 20px;
    }

    .status-card {
      text-align: center;
    }

    .role-reveal-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background: var(--color-card-bg);
      border-radius: 12px;
      box-shadow: 0 8px 16px var(--color-shadow);
      padding: 20px;
      transition: all 0.3s;
      min-height: 300px;
    }

    .tap-area {
      text-align: center;
      cursor: pointer;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .lock-icon {
        font-size: 4rem;
        margin-bottom: 20px;
      }
    }

    .role-content {
      width: 100%;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .imposter-text {
      color: #e74c3c;
      font-size: 1.5rem;
      letter-spacing: 2px;
    }

    .citizen-text {
      color: #27ae60;
      font-size: 1.5rem;
      letter-spacing: 2px;
    }

    .word-display {
      h1 {
        font-size: 2.5rem;
        margin-top: 10px;
        color: var(--color-gold-dark);
      }
    }

    .starting-player-info {
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: 20px;
        align-items: center;
        
        h3 {
            color: var(--color-text-secondary);
        }

        .starting-player-name {
            font-size: 2.5rem;
            color: var(--color-primary);
            font-weight: bold;
            padding: 10px 20px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 8px;
        }
    }
  `]
})
export class RoleRevealComponent {
  gameService = inject(GameService);
  router = inject(Router);

  currentPlayerIndex = signal(0);
  isRevealing = false;
  showStartingPlayer = false;

  currentPlayer() {
    return this.gameService.players()[this.currentPlayerIndex()];
  }

  showRole() {
    this.isRevealing = true;
  }

  nextPlayer() {
    this.isRevealing = false;
    if (this.isLastPlayer()) {
      this.showStartingPlayer = true;
    } else {
      this.currentPlayerIndex.update(i => i + 1);
    }
  }

  startDateGame() {
    this.gameService.setPhase('discussion');
    this.router.navigate(['/discussion']);
  }

  getStartingPlayerName() {
    const starterId = this.gameService.startingPlayerId();
    const player = this.gameService.players().find(p => p.id === starterId);
    return player ? player.name : 'Unknown';
  }

  isLastPlayer() {
    return this.currentPlayerIndex() === this.gameService.players().length - 1;
  }
}
