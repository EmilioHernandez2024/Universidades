import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Universidad2 } from './universidad-2';

describe('Universidad2', () => {
  let component: Universidad2;
  let fixture: ComponentFixture<Universidad2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Universidad2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Universidad2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
