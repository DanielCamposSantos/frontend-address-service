import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopupNotificacao } from './popup-notificacao';

describe('PopupNotificacao', () => {
  let component: PopupNotificacao;
  let fixture: ComponentFixture<PopupNotificacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopupNotificacao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopupNotificacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
