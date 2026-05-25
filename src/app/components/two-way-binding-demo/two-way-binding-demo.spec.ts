import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoWayBindingDemo } from './two-way-binding-demo';

describe('TwoWayBindingDemo', () => {
  let component: TwoWayBindingDemo;
  let fixture: ComponentFixture<TwoWayBindingDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TwoWayBindingDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(TwoWayBindingDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
