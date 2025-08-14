import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {createReducer, provideStore} from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {catReducer} from './ngrx/thecat/cat.reducer';
import * as catEffects from './ngrx/thecat/cat.effects';
import {provideHttpClient} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideStore(
      {
        cat: catReducer
      }
    ),
    provideEffects(
      catEffects,
    )]
};
