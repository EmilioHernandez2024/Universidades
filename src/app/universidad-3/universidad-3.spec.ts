import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Universidad3 } from './universidad-3';

describe('Universidad3', () => {
  let component: Universidad3;
  let fixture: ComponentFixture<Universidad3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Universidad3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Universidad3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
