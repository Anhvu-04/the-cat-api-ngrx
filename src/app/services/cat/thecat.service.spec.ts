import { TestBed } from '@angular/core/testing';

import { ThecatService } from './thecat.service';

describe('ThecatService', () => {
  let service: ThecatService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThecatService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
