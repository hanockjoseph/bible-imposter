import { Routes } from '@angular/router';
import { SetupComponent } from './components/setup/setup.component';
import { RoleRevealComponent } from './components/role-reveal/role-reveal.component';
import { DiscussionComponent } from './components/discussion/discussion.component';
import { VotingComponent } from './components/voting/voting.component';
import { ResultsComponent } from './components/results/results.component';
import { inject } from '@angular/core';
import { GameService } from './services/game.service';
import { Router } from '@angular/router';

const gameGuard = () => {
    const gameService = inject(GameService);
    const router = inject(Router);
    if (gameService.players().length < 3) {
        return router.parseUrl('/');
    }
    return true;
};

export const routes: Routes = [
    { path: '', component: SetupComponent },
    { path: 'reveal', component: RoleRevealComponent, canActivate: [gameGuard] },
    { path: 'discussion', component: DiscussionComponent, canActivate: [gameGuard] },
    { path: 'voting', component: VotingComponent, canActivate: [gameGuard] },
    { path: 'results', component: ResultsComponent, canActivate: [gameGuard] },
    { path: '**', redirectTo: '' }
];
