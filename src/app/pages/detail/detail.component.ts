import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {TheCatState} from '../../ngrx/thecat/cat.state';
import * as TheCatActions from '../../ngrx/thecat/cat.actions';
import {Observable, Subscription} from 'rxjs';
import {TheCatModel} from '../../models/cat.model';
import {ActivatedRoute} from '@angular/router';
import {MatCard, MatCardContent, MatCardHeader, MatCardImage, MatCardTitle} from '@angular/material/card';
import {AsyncPipe} from '@angular/common';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-detail',
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatCardTitle,
    AsyncPipe,
    MatProgressSpinnerModule
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit, OnDestroy {
  cat$!: Observable<TheCatModel>;
  subscription: Subscription[] = [];
  isLoadingDetail$!: Observable<any>;

 constructor(
   private activatedRoute: ActivatedRoute,
   private store: Store<{
   cat: TheCatState;
 }>) {
  this.cat$ = this.store.select('cat', 'catDetail');
  let {id} = this.activatedRoute.snapshot.params;
  this.store.dispatch(TheCatActions.getCatById({id: id}));
  this.isLoadingDetail$ = this.store.select('cat', 'isLoading');
 }

 ngOnInit() {
  this.subscription.push(
    this.cat$.subscribe((cat) => {
      console.log('Cat Detail:', cat);
      }
    )
  )
 }

  ngOnDestroy() {
    this.subscription.forEach(sub => sub.unsubscribe());
 }
}
