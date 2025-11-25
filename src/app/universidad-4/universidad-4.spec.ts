import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Universidad4 } from './universidad-4';

describe('Universidad4', () => {
  let component: Universidad4;
  let fixture: ComponentFixture<Universidad4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Universidad4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Universidad4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
