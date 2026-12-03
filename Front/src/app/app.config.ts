import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { routes } from './app.routes';
import { FavoritesState } from './core/states/favorites/favorites.state';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    // Les paramètres de route (:id) arrivent directement dans les input() des pages.
    provideRouter(routes, withComponentInputBinding()),
    // Les favoris sont gardés dans le localStorage et restaurés au rechargement.
    provideStore([FavoritesState], withNgxsStoragePlugin({ keys: ['favorites'] })),
  ],
};
