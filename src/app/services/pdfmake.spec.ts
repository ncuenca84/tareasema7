import { TestBed } from '@angular/core/testing';

import { Pdfmake } from './pdfmake';

describe('Pdfmake', () => {
  let service: Pdfmake;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pdfmake);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
