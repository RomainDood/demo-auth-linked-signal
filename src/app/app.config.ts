import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { Auth } from './auth';

export const appConfig: ApplicationConfig = {
  providers: [
    Auth,
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
