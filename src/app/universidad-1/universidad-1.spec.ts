import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Universidad1 } from './universidad-1';

describe('Universidad1', () => {
  let component: Universidad1;
  let fixture: ComponentFixture<Universidad1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Universidad1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Universidad1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
