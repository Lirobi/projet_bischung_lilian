import { Pollution } from '../../models/pollution.model';

/** Ajoute une pollution aux favoris. */
export class AddFavorite {
  static readonly type = '[Favorites] Add';
  constructor(public readonly pollution: Pollution) {}
}

/** Retire une pollution des favoris. */
export class RemoveFavorite {
  static readonly type = '[Favorites] Remove';
  constructor(public readonly pollutionId: number | string) {}
}

/** Vide la liste des favoris. */
export class ClearFavorites {
  static readonly type = '[Favorites] Clear';
}

/** Ajoute la pollution si elle n'est pas en favori, la retire sinon. */
export class ToggleFavorite {
  static readonly type = '[Favorites] Toggle';
  constructor(public readonly pollution: Pollution) {}
}
