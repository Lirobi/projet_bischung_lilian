import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngxs/store';
import { Auth } from './core/services/auth';
import { FavoritesState } from './core/states/favorites/favorites.state';
import { Logo } from './shared/ui/logo';
import { Toast } from './shared/ui/toast';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Logo, Toast],
  template: `
    <header>
      <a routerLink="/pollutions" class="home" aria-label="Accueil"><app-logo /></a>
      <nav>
        <a routerLink="/pollutions" routerLinkActive="active">Pollutions</a>
        <a routerLink="/favoris" routerLinkActive="active">
          Favoris <span class="badge">{{ favoritesCount() }}</span>
        </a>
        <a routerLink="/utilisateurs" routerLinkActive="active">Utilisateurs</a>
        @if (auth.isLoggedIn()) {
          <button type="button" (click)="logout()">Déconnexion</button>
        } @else {
          <a routerLink="/inscription" routerLinkActive="active">Inscription</a>
          <a routerLink="/connexion" routerLinkActive="active">Connexion</a>
        }
      </nav>
    </header>
    <main class="anim-page-in">
      <router-outlet />
    </main>
    <app-toast />
  `,
  styles: `
    header {
      max-width: 62rem;
      margin: 0 auto;
      padding: 1rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 1rem;
    }
    .home {
      text-decoration: none;
    }
    app-logo {
      font-size: 1.25rem;
    }
    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25rem;
    }
    nav a,
    nav button {
      padding: 0.4rem 0.75rem;
      border-radius: var(--radius-md);
      color: var(--foreground-muted);
      font-size: 0.875rem;
      font-weight: 500;
      text-decoration: none;
    }
    nav button {
      border: 0;
      background: none;
      cursor: pointer;
      font-family: inherit;
    }
    .badge {
      display: inline-block;
      min-width: 1.25rem;
      padding: 0 0.35rem;
      border-radius: var(--radius-full);
      background: var(--accent-500);
      color: var(--accent-contrast);
      font-size: 0.75rem;
      line-height: 1.25rem;
      text-align: center;
    }
    nav a:hover,
    nav button:hover {
      background: var(--surface-muted);
    }
    nav a.active {
      color: var(--accent-600);
      background: var(--accent-50);
    }
    main {
      max-width: 62rem;
      margin: 0 auto;
      padding: 0 1rem 2.5rem;
    }
  `,
})
export class App {
  protected readonly auth = inject(Auth);
  protected readonly favoritesCount = inject(Store).selectSignal(FavoritesState.countFavorites);
  private readonly router = inject(Router);

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/connexion');
  }
}
