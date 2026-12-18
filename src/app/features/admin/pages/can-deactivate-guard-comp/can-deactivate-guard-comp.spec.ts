import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanDeactivateGuardComp } from './can-deactivate-guard-comp';

describe('CanDeactivateGuardComp', () => {
  let component: CanDeactivateGuardComp;
  let fixture: ComponentFixture<CanDeactivateGuardComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanDeactivateGuardComp],
    }).compileComponents();

    fixture = TestBed.createComponent(CanDeactivateGuardComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
