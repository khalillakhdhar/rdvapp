import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateRdv } from './update-rdv';

describe('UpdateRdv', () => {
  let component: UpdateRdv;
  let fixture: ComponentFixture<UpdateRdv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateRdv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateRdv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
