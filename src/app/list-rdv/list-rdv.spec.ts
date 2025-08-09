import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRdv } from './list-rdv';

describe('ListRdv', () => {
  let component: ListRdv;
  let fixture: ComponentFixture<ListRdv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListRdv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListRdv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
