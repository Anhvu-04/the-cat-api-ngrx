import {TheCatModel} from '../../models/cat.model';


export interface TheCatState {
  catList: TheCatModel[];
  catDetail: TheCatModel;
  isLoading: boolean;
  error: any;
}
