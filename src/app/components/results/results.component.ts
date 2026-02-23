import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../services/game.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="results-container">
      <div class="card result-card fade-in">
        <h1>Game Over</h1>
      </div>

      <div class="card reveal-card fade-in" style="animation-delay: 0.2s">
        <div class="reveal-section">
            <span class="label">The Word Was</span>
            <div class="word">{{ gameService.currentWord() }}</div>
        </div>
        
        <div class="divider"></div>

        <div class="reveal-section imposter-section">
            <span class="label">The Imposter Was</span>
            <div class="imposter-name">{{ getImposterName() }}</div>
            <div class="imposter-icon">🕵️</div>
        </div>
      </div>

      <button class="btn-primary btn-large fade-in" style="animation-delay: 0.4s" (click)="playAgain()">
        Play Again 🔄
      </button>
    </div>
  `,
  styles: [`
    .results-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      justify-content: center;
      gap: 20px;
    }

    .result-card {
      text-align: center;
      padding: 30px;
      
      h1 {
        font-size: 3rem;
        background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin: 0;
      }
    }

    .reveal-card {
      display: flex;
      flex-direction: column;
      gap: 20px;
      text-align: center;
      padding: 40px;
    }

    .reveal-section {
        display: flex;
        flex-direction: column;
        gap: 10px;
        
        .label {
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: var(--color-text-light);
            font-weight: 600;
        }
    }

    .word {
        font-size: 2.5rem;
        font-family: var(--font-display);
        color: var(--color-primary-dark);
        font-weight: bold;
    }

    .imposter-section {
        .imposter-name {
            font-size: 2.5rem;
            color: #e74c3c;
            font-weight: bold;
        }
        
        .imposter-icon {
            font-size: 3rem;
            margin-top: 10px;
            animation: bounce 2s infinite;
        }
    }

    .divider {
        height: 1px;
        background: rgba(0,0,0,0.1);
        width: 100%;
    }

    .btn-large {
      margin-top: 20px;
      font-size: 1.2rem;
      width: 100%;
    }

    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
        40% {transform: translateY(-10px);}
        60% {transform: translateY(-5px);}
    }
  `]
})
export class ResultsComponent {
  gameService = inject(GameService);
  router = inject(Router);

  getImposterName() {
    return this.gameService.players().find(p => p.role === 'imposter')?.name || 'Unknown';
  }

  playAgain() {
    this.gameService.resetGame();
    this.router.navigate(['/']);
  }
}
