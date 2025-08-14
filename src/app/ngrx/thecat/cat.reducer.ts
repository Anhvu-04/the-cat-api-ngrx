import {createReducer, on} from '@ngrx/store';
import * as catActions from './cat.actions';
import {TheCatState} from './cat.state';
import {TheCatModel} from '../../models/cat.model';

export const initialCatState: TheCatState = {
  catList: <TheCatModel[]>{},
  catDetail: <TheCatModel>{},
  isLoading: false,
  error: null,
}

export const catReducer = createReducer(
  initialCatState,
  on(catActions.getAllCats, (state, {type}) => {
    console.log(type);
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),

  on(catActions.getAllCatsSuccess, (state, {catList, type}) => {
    console.log(type);
    return {
      ...state,
      catList: catList,
      isLoading: false,
      error: null
    };
  }),

  on(catActions.getAllCatsFailure, (state, {error, type}) => {
    console.log(type);
    return {
      ...state,
      isLoading: false,
      error: error()
    };
  }),

  on(catActions.getCatById , (state, {id, type}) => {
    console.log(type);
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),

  on(catActions.getCatByIdSuccess, (state, {cat, type}) => {
    console.log(type);
    return {
      ...state,
      catDetail: cat,
      isLoading: false,
      error: null
    };
  }),

  on(catActions.getCatByIdFailure, (state, {error, type}) => {
    console.log(type);
    return {
      ...state,
      isLoading: false,
      error: error()
    };
  })
);
