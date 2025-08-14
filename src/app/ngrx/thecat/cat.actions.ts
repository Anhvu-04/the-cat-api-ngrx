import {createAction, props} from '@ngrx/store';
import {TheCatModel} from '../../models/cat.model';

export const getAllCats = createAction('[Cat] Get All Cats');

export const getAllCatsSuccess = createAction('[Cat] Get All Cats Success',
  props<{catList: TheCatModel[]}>()
);

export const getAllCatsFailure = createAction('[Cat] Get All Cats Failure',
  props<{error: any}>()
);

export const getCatById = createAction('[Cat] Get Cat By Id',
  props<{id: string}>()
);

export const getCatByIdSuccess = createAction('[Cat] Get Cat By Id Success',
  props<{cat: TheCatModel}>()
);

export const getCatByIdFailure = createAction('[Cat] Get Cat By Id Failure',
  props<{error: any}>()
);
