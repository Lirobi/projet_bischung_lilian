import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { POLLUTION_TYPE_LABELS } from '../../core/models/pollution.model';
import { ClearFavorites } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { formatDateFr } from '../../shared/format';
import { Button } from '../../shared/ui/button';
import { ConfirmDialog } from '../../shared/ui/confirm-dialog';
import { ToastService } from '../../shared/ui/toast';
import { FavoriteButton } from './favorite-button';

/** Page « Mes favoris » (/favoris), alimentée par le store. */
@Component({
  selector: 'app-favorites-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Button, ConfirmDialog, FavoriteButton],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.css',
})
export class FavoritesPage {
  private readonly store = inject(Store);
  private readonly toast = inject(ToastService);

  protected readonly favorites = this.store.selectSignal(FavoritesState.getFavorites);
  protected readonly confirmingClear = signal(false);
  protected readonly typeLabels = POLLUTION_TYPE_LABELS;
  protected readonly formatDate = formatDateFr;

  protected clear(): void {
    this.confirmingClear.set(false);
    this.store.dispatch(new ClearFavorites());
    this.toast.show('Favoris vidés');
  }
}
