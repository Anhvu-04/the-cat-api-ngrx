import {Actions, createEffect, ofType} from '@ngrx/effects';
import {inject} from '@angular/core';
import {ThecatService} from '../../services/cat/thecat.service';
import {catchError, map, of, switchMap} from 'rxjs';
import * as catActions from './cat.actions';

export const characterList = createEffect(
  (action$ = inject(Actions), CatService = inject(ThecatService)) => {
    return action$.pipe(
      ofType(catActions.getAllCats),
      switchMap(() =>
        CatService.getAllTheCats().pipe(
          map((cat) =>catActions.getAllCatsSuccess ({catList: cat})),
          catchError((error: {error: any}) =>
            of(catActions.getAllCatsFailure({error: error}))
          )
        )
      )
    )
  },
  {functional: true}
)

export const catById = createEffect(
  (action$ = inject(Actions), CatService = inject(ThecatService)) => {
    return action$.pipe(
      ofType(catActions.getCatById),
      switchMap((action) =>
        CatService.getCatById(action.id).pipe(
          map((cat) => catActions.getCatByIdSuccess({cat: cat})),
          catchError((error: {error: any}) =>
            of(catActions.getCatByIdFailure({error: error}))
          )
        )
      )
    )
  },
  {functional: true}
);
