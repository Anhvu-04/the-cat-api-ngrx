import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TheCatModel} from '../../models/cat.model';

@Injectable({
  providedIn: 'root'
})
export class ThecatService {

  constructor(private http: HttpClient) {
  }

  getAllTheCats() {
    return this.http.get<TheCatModel[]>('https://api.thecatapi.com/v1/images/search?limit=10');
  }
  getCatById(id: string) {
    return this.http.get<TheCatModel>(`https://api.thecatapi.com/v1/images/${id}`);
  }
}
