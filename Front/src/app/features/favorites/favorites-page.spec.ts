import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Store, provideStore } from '@ngxs/store';
import { Pollution } from '../../core/models/pollution.model';
import { AddFavorite } from '../../core/states/favorites/favorites.actions';
import { FavoritesState } from '../../core/states/favorites/favorites.state';
import { FavoritesPage } from './favorites-page';

describe('FavoritesPage', () => {
  const pollution: Pollution = {
    id: 1,
    title: 'Bouteilles sur la plage',
    type: 'plastic',
    description: 'Beaucoup de déchets',
    observedAt: '2026-05-01',
    location: 'Nice',
    latitude: 43.7,
    longitude: 7.26,
    photoUrl: null,
  };

  let fixture: ComponentFixture<FavoritesPage>;
  let el: HTMLElement;
  let store: Store;

  const click = async (selector: string) => {
    el.querySelector<HTMLElement>(selector)!.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideStore([FavoritesState])] });
    store = TestBed.inject(Store);
    store.dispatch(new AddFavorite(pollution));
    fixture = TestBed.createComponent(FavoritesPage);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  it("retire un favori avec l'étoile et affiche le message de liste vide", async () => {
    expect(el.textContent).toContain('Bouteilles sur la plage');
    await click('app-favorite-button button');

    expect(el.textContent).toContain('Aucun favori enregistré');
  });

  it('garde les favoris quand on annule la purge', async () => {
    await click('.head app-button');
    await click('app-confirm-dialog .actions app-button:first-child');

    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(1);
  });

  it('vide les favoris quand on confirme', async () => {
    await click('.head app-button');
    await click('app-confirm-dialog .actions app-button:last-child');

    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(0);
    expect(el.textContent).toContain('Aucun favori enregistré');
  });
});
