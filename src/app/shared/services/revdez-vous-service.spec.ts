import { TestBed } from '@angular/core/testing';

import { RevdezVousService } from './revdez-vous-service';

describe('RevdezVousService', () => {
  let service: RevdezVousService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RevdezVousService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
