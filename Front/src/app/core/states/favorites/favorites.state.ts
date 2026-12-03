import { Injectable } from '@angular/core';
import { Action, Selector, State, StateContext } from '@ngxs/store';
import { Pollution } from '../../models/pollution.model';
import { AddFavorite, ClearFavorites, RemoveFavorite, ToggleFavorite } from './favorites.actions';

export interface FavoritesStateModel {
  items: Pollution[];
}

const hasId = (items: Pollution[], id: number | string): boolean => items.some((p) => String(p.id) === String(id));

/** Pollutions mises en favori. La clé `favorites` est gardée dans le localStorage (voir app.config.ts). */
@State<FavoritesStateModel>({
  name: 'favorites',
  defaults: { items: [] },
})
@Injectable()
export class FavoritesState {
  @Selector()
  static getFavorites(state: FavoritesStateModel): Pollution[] {
    return state.items;
  }

  @Selector()
  static countFavorites(state: FavoritesStateModel): number {
    return state.items.length;
  }

  @Selector()
  static isFavorite(state: FavoritesStateModel): (id: number | string) => boolean {
    return (id) => hasId(state.items, id);
  }

  @Action(AddFavorite)
  add(ctx: StateContext<FavoritesStateModel>, { pollution }: AddFavorite): void {
    const { items } = ctx.getState();
    if (!hasId(items, pollution.id)) {
      ctx.patchState({ items: [...items, pollution] });
    }
  }

  @Action(RemoveFavorite)
  remove(ctx: StateContext<FavoritesStateModel>, { pollutionId }: RemoveFavorite): void {
    const { items } = ctx.getState();
    ctx.patchState({ items: items.filter((p) => String(p.id) !== String(pollutionId)) });
  }

  @Action(ClearFavorites)
  clear(ctx: StateContext<FavoritesStateModel>): void {
    ctx.patchState({ items: [] });
  }

  @Action(ToggleFavorite)
  toggle(ctx: StateContext<FavoritesStateModel>, { pollution }: ToggleFavorite) {
    return ctx.dispatch(
      hasId(ctx.getState().items, pollution.id) ? new RemoveFavorite(pollution.id) : new AddFavorite(pollution),
    );
  }
}
