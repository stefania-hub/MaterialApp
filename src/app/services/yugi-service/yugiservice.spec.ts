import { TestBed } from '@angular/core/testing';

import { Yugiservice } from './yugiservice';

describe('Yugiservice', () => {
  let service: Yugiservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Yugiservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
