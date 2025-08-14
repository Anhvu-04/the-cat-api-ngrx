import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {TheCatState} from '../../ngrx/thecat/cat.state';
import {Observable, Subscription} from 'rxjs';
import {TheCatModel} from '../../models/cat.model';
import * as TheCatActions from '../../ngrx/thecat/cat.actions';
import {Router} from '@angular/router';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {AsyncPipe} from '@angular/common';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-home',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,
    MatCardActions,
    MatButton,
    AsyncPipe,
    MatProgressSpinnerModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, OnDestroy {
  subscription: Subscription[] = [];
  catList$!: Observable<TheCatModel[]>;
  isLoadingHome$!: Observable<any>;

  constructor(
    private router: Router,
    private store: Store<{
    cat: TheCatState;
  }>) {
    this.catList$ = this.store.select('cat', 'catList');
    this.store.dispatch(TheCatActions.getAllCats());
    this.isLoadingHome$ = this.store.select('cat', 'isLoading');
  }

  ngOnInit() {
    this.subscription.push(
      this.catList$.subscribe(catList => {
          console.log('Cat List:', catList);
        }
      )
    )
  }

  ngOnDestroy() {
    this.subscription.forEach(cat => cat.unsubscribe());
  }

  navigateToDetail(id: string) {
    this.router.navigate(['detail/' + id]);
  }
}
