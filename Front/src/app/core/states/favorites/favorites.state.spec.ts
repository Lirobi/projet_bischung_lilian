import { TestBed } from '@angular/core/testing';
import { Store, provideStore } from '@ngxs/store';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { Pollution } from '../../models/pollution.model';
import { AddFavorite, ClearFavorites, RemoveFavorite, ToggleFavorite } from './favorites.actions';
import { FavoritesState } from './favorites.state';

describe('FavoritesState', () => {
  const pollution = (id: number): Pollution => ({
    id,
    title: `Pollution ${id}`,
    type: 'plastic',
    description: 'Description',
    observedAt: '2026-05-01',
    location: 'Nice',
    latitude: 43.7,
    longitude: 7.26,
    photoUrl: null,
  });

  const createStore = (): Store => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideStore([FavoritesState], withNgxsStoragePlugin({ keys: ['favorites'] }))],
    });
    return TestBed.inject(Store);
  };

  const ids = (store: Store) => store.selectSnapshot(FavoritesState.getFavorites).map((p) => p.id);

  beforeEach(() => localStorage.clear());
  afterAll(() => localStorage.clear());

  it('ajoute sans doublon', () => {
    const store = createStore();
    store.dispatch([new AddFavorite(pollution(1)), new AddFavorite(pollution(1)), new AddFavorite(pollution(2))]);

    expect(ids(store)).toEqual([1, 2]);
    expect(store.selectSnapshot(FavoritesState.countFavorites)).toBe(2);
  });

  it("retire, que l'id soit un nombre ou une chaîne", () => {
    const store = createStore();
    store.dispatch([new AddFavorite(pollution(1)), new AddFavorite(pollution(2)), new RemoveFavorite('1')]);

    expect(ids(store)).toEqual([2]);
  });

  it('bascule un favori', () => {
    const store = createStore();
    store.dispatch(new ToggleFavorite(pollution(1)));
    expect(store.selectSnapshot(FavoritesState.isFavorite)(1)).toBe(true);

    store.dispatch(new ToggleFavorite(pollution(1)));
    expect(store.selectSnapshot(FavoritesState.isFavorite)(1)).toBe(false);
  });

  it('vide la liste', () => {
    const store = createStore();
    store.dispatch([new AddFavorite(pollution(1)), new ClearFavorites()]);

    expect(ids(store)).toEqual([]);
  });

  it('crée un nouveau tableau à chaque changement', () => {
    const store = createStore();
    const before = store.selectSnapshot(FavoritesState.getFavorites);
    store.dispatch(new AddFavorite(pollution(1)));

    expect(store.selectSnapshot(FavoritesState.getFavorites)).not.toBe(before);
    expect(before).toEqual([]);
  });

  it('retrouve les favoris après un rechargement', () => {
    createStore().dispatch(new AddFavorite(pollution(1)));

    expect(ids(createStore())).toEqual([1]);
  });
});
