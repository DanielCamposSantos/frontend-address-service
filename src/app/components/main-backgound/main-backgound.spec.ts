import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainBackgound } from './main-backgound';

describe('MainBackgound', () => {
  let component: MainBackgound;
  let fixture: ComponentFixture<MainBackgound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainBackgound]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainBackgound);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
