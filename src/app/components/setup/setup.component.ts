import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameService } from '../../services/game.service';
import { WordService } from '../../services/word.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-setup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="setup-container">
      <header>
        <h1>Bible Imposter</h1>
        <p>Find the one who doesn't know the word!</p>
      </header>

      <div class="card player-input">
        <h2>Add Players</h2>
        <div class="input-group">
          <input 
            type="text" 
            [(ngModel)]="newPlayerName" 
            (keyup.enter)="addPlayer()"
            placeholder="Enter player name"
            aria-label="Player name"
          >
          <button class="btn-primary" (click)="addPlayer()">Add</button>
        </div>
        
        <ul class="player-list">
          <li *ngFor="let player of gameService.players()">
            <span>{{ player.name }}</span>
            <button class="btn-icon" (click)="removePlayer(player.id)" aria-label="Remove player">❌</button>
          </li>
        </ul>
        <p *ngIf="gameService.players().length < 3" class="warning">Need at least 3 players to start.</p>
      </div>

      <div class="card categories">
        <h2>Select Categories</h2>
        <div class="category-grid">
          <button 
            *ngFor="let category of wordService.getCategories()"
            class="category-btn"
            [class.selected]="gameService.selectedCategories().includes(category.id)"
            (click)="toggleCategory(category.id)"
          >
            <span class="icon">{{ category.icon }}</span>
            <span class="name">{{ category.name }}</span>
          </button>
        </div>
      </div>

      <button 
        class="btn-primary btn-large" 
        [disabled]="gameService.players().length < 3 || gameService.selectedCategories().length === 0"
        (click)="startGame()"
      >
        Start Game
      </button>
    </div>
  `,
  styles: [`
    .setup-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    
    header {
      text-align: center;
      margin-bottom: 30px;
      
      h1 {
        font-size: 3rem;
        margin-bottom: 0.5rem;
        background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      p {
        color: var(--color-text-light);
        font-size: 1.1rem;
      }
    }

    .input-group {
      display: flex;
      gap: 12px;
      margin-bottom: 20px;

      input {
        flex: 1;
        padding: 14px 16px;
        border: 2px solid transparent;
        background: #f0f2f5;
        border-radius: var(--radius-sm);
        font-size: 1rem;
        transition: all 0.2s;
        
        &:focus {
          outline: none;
          background: white;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.1);
        }
      }
    }

    .player-list {
      list-style: none;
      
      li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        margin-bottom: 8px;
        background: #f8f9fa;
        border-radius: var(--radius-sm);
        transition: transform 0.2s;
        
        &:hover {
            transform: translateX(4px);
            background: white;
            box-shadow: var(--shadow-sm);
        }
      }
    }

    .btn-icon {
      background: none;
      padding: 5px;
      font-size: 0.8rem;
    }

    .warning {
      color: #e74c3c;
      font-size: 0.9rem;
      margin-top: 10px;
    }

    .category-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }

    .category-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 20px;
      background: white;
      border: 2px solid transparent;
      border-radius: var(--radius-sm);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      box-shadow: var(--shadow-sm);
      cursor: pointer;

      .icon {
        font-size: 2rem;
        transition: transform 0.3s;
      }

      &.selected {
        border-color: var(--color-primary);
        background-color: #fff9e6;
        transform: translateY(-4px);
        box-shadow: var(--shadow-md);
        
        .icon {
            transform: scale(1.1);
        }
      }
      
      &:hover {
        border-color: var(--color-primary-dark);
        transform: translateY(-2px);
      }
    }

    .btn-large {
      width: 100%;
      font-size: 1.2rem;
      padding: 16px;
    }
  `]
})
export class SetupComponent {
  gameService = inject(GameService);
  wordService = inject(WordService);
  router = inject(Router);

  newPlayerName = '';

  addPlayer() {
    if (this.newPlayerName.trim()) {
      this.gameService.addPlayer(this.newPlayerName.trim());
      this.newPlayerName = '';
    }
  }

  removePlayer(id: number) {
    this.gameService.removePlayer(id);
  }

  toggleCategory(id: string) {
    this.gameService.toggleCategory(id);
  }

  startGame() {
    if (this.gameService.players().length >= 3 && this.gameService.selectedCategories().length > 0) {
      const word = this.wordService.getRandomWordFromCategories(this.gameService.selectedCategories());
      this.gameService.startGame(word);
      this.router.navigate(['/reveal']);
    }
  }
}
