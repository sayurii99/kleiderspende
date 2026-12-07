import { TestBed } from '@angular/core/testing';
import { SpendeSpeicher } from './spende-speicher';

describe('SpendeSpeicher', () => {
  let service: SpendeSpeicher;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpendeSpeicher);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
