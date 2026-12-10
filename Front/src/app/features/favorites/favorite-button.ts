import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Store } from '@ngxs/store';
import { Pollution } from '../../core/models/pollution.model';
import { ToggleFavorite } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { ToastService } from '../../shared/ui/toast';

/** Étoile pleine ou vide qui ajoute ou retire une pollution des favoris. */
@Component({
  selector: 'app-favorite-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      [class.on]="active()"
      [attr.aria-pressed]="active()"
      [attr.aria-label]="label()"
      [title]="label()"
      (click)="toggle()"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z" />
      </svg>
    </button>
  `,
  styles: `
    button {
      width: 2.75rem;
      height: 2.75rem;
      padding: 0;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: var(--radius-full);
      background: none;
      color: var(--foreground-muted);
      cursor: pointer;
      transition: transform 0.1s ease-out;
    }
    button:hover {
      background: var(--surface-muted);
    }
    button:active {
      transform: scale(0.92);
    }
    button:focus-visible {
      outline: 2px solid var(--accent-300);
      outline-offset: 2px;
    }
    button.on {
      color: var(--warning-500);
    }
    svg {
      width: 1.5rem;
      height: 1.5rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.75;
      stroke-linejoin: round;
    }
    .on svg {
      fill: currentColor;
    }
    @media (prefers-reduced-motion: reduce) {
      button:active {
        transform: none;
      }
    }
  `,
})
export class FavoriteButton {
  readonly pollution = input.required<Pollution>();

  private readonly store = inject(Store);
  private readonly toast = inject(ToastService);
  private readonly isFavorite = this.store.selectSignal(FavoritesState.isFavorite);

  protected readonly active = computed(() => this.isFavorite()(this.pollution().id));
  protected readonly label = computed(() => (this.active() ? 'Retirer des favoris' : 'Ajouter aux favoris'));

  protected toggle(): void {
    this.store.dispatch(new ToggleFavorite(this.pollution()));
    this.toast.show(this.active() ? 'Ajouté aux favoris' : 'Retiré des favoris');
  }
}
