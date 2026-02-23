import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-discussion',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="discussion-container">
      <div class="card instructions-card fade-in">
        <div class="icon">🗣️</div>
        <h2>Time to Discuss!</h2>
        <p>Ask questions to find the imposter, but be careful not to reveal the word!</p>
      </div>

      <div class="actions fade-in" style="animation-delay: 0.2s">
        <button class="btn-primary btn-large" (click)="revealImposter()">
            <span class="btn-text">Reveal Imposter</span>
            <span class="btn-icon">🕵️</span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .discussion-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      justify-content: center;
      gap: 30px;
    }

    .instructions-card {
      text-align: center;
      padding: 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 15px;

      .icon {
        font-size: 4rem;
        margin-bottom: 10px;
        animation: float 3s ease-in-out infinite;
      }

      h2 {
        font-size: 2rem;
        color: var(--color-primary-dark);
      }

      p {
        font-size: 1.1rem;
        color: var(--color-text-light);
        max-width: 80%;
      }
    }

    .btn-large {
      width: 100%;
      font-size: 1.3rem;
      padding: 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
      border-radius: var(--radius-md);
      
      .btn-icon {
        font-size: 1.5rem;
      }
    }

    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
  `]
})
export class DiscussionComponent {
  gameService = inject(GameService);
  router = inject(Router);

  revealImposter() {
    this.gameService.revealImposter();
    this.router.navigate(['/results']);
  }
}
