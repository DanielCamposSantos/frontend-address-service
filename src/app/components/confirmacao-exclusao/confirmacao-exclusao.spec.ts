import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmacaoExclusao } from './confirmacao-exclusao';

describe('ConfirmacaoExclusao', () => {
  let component: ConfirmacaoExclusao;
  let fixture: ComponentFixture<ConfirmacaoExclusao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmacaoExclusao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmacaoExclusao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
