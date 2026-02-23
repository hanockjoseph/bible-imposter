import { Injectable, signal, WritableSignal, computed } from '@angular/core';

export interface Player {
    id: number;
    name: string;
    role: 'imposter' | 'citizen';
    isEliminated: boolean;
}

export type GamePhase = 'setup' | 'reveal' | 'discussion' | 'voting' | 'results';

@Injectable({
    providedIn: 'root'
})
export class GameService {
    players: WritableSignal<Player[]> = signal([]);
    selectedCategories: WritableSignal<string[]> = signal([]);
    currentWord: WritableSignal<string> = signal('');
    currentPhase: WritableSignal<GamePhase> = signal('setup');
    startingPlayerId: WritableSignal<number | null> = signal(null);

    // Game State checks
    imposter = computed(() => this.players().find(p => p.role === 'imposter'));
    winner: WritableSignal<'imposter' | 'citizens' | null> = signal(null);
    score: WritableSignal<{ citizens: number, imposter: number }> = signal({ citizens: 0, imposter: 0 });

    nextPlayerId = 1;

    constructor() {
        this.loadState();
    }

    addPlayer(name: string) {
        this.players.update(players => [...players, { id: this.nextPlayerId++, name, role: 'citizen', isEliminated: false }]);
        this.saveState();
    }

    removePlayer(id: number) {
        this.players.update(players => players.filter(p => p.id !== id));
        this.saveState();
    }

    toggleCategory(categoryId: string) {
        this.selectedCategories.update(categories => {
            if (categories.includes(categoryId)) {
                return categories.filter(id => id !== categoryId);
            } else {
                return [...categories, categoryId];
            }
        });
        this.saveState();
    }

    startGame(word: string) {
        this.currentWord.set(word);

        // Assign Roles
        const players = [...this.players()];
        const imposterIndex = Math.floor(Math.random() * players.length);

        players.forEach((p, index) => {
            p.role = index === imposterIndex ? 'imposter' : 'citizen';
            p.isEliminated = false;
        });

        this.players.set(players);

        // Select starting player from players (including imposter)
        const startingPlayerIndex = Math.floor(Math.random() * players.length);
        this.startingPlayerId.set(players[startingPlayerIndex].id);

        this.currentPhase.set('reveal');
        this.winner.set(null);
        this.saveState();
    }

    setPhase(phase: GamePhase) {
        this.currentPhase.set(phase);
        this.saveState();
    }

    votePlayer(playerId: number) {
        const player = this.players().find(p => p.id === playerId);
        if (!player) return;

        if (player.role === 'imposter') {
            this.winner.set('citizens');
            this.score.update(s => ({ ...s, citizens: s.citizens + 1 }));
        } else {
            this.winner.set('imposter');
            this.score.update(s => ({ ...s, imposter: s.imposter + 1 }));
        }
        this.currentPhase.set('results');
        this.saveState();
    }

    revealImposter() {
        this.currentPhase.set('results');
        this.saveState();
    }

    resetGame() {
        this.currentPhase.set('setup');
        this.winner.set(null);
        this.currentWord.set('');
        // Keep players and category for next round
        this.saveState();
    }

    private saveState() {
        localStorage.setItem('bible_imposter_state', JSON.stringify({
            players: this.players(),
            selectedCategories: this.selectedCategories(),
            currentPhase: this.currentPhase(),
            currentWord: this.currentWord(),
            score: this.score(),
            startingPlayerId: this.startingPlayerId()
        }));
    }

    private loadState() {
        const saved = localStorage.getItem('bible_imposter_state');
        if (saved) {
            const state = JSON.parse(saved);
            this.players.set(state.players || []);
            this.selectedCategories.set(state.selectedCategories || []);
            this.currentPhase.set(state.currentPhase || 'setup');
            this.currentWord.set(state.currentWord || '');
            this.score.set(state.score || { citizens: 0, imposter: 0 });
            this.startingPlayerId.set(state.startingPlayerId || null);
            // Fix nextPlayerId
            if (this.players().length > 0) {
                this.nextPlayerId = Math.max(...this.players().map(p => p.id)) + 1;
            }
        }
    }
}
