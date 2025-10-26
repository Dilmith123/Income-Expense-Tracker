import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateExpense } from './update-expense';

describe('UpdateExpense', () => {
  let component: UpdateExpense;
  let fixture: ComponentFixture<UpdateExpense>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateExpense]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateExpense);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
