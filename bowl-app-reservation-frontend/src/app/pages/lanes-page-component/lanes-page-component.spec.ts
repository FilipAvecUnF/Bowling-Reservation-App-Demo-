import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LanesPageComponent } from './lanes-page-component';

describe('LanesPageComponent', () => {
  let component: LanesPageComponent;
  let fixture: ComponentFixture<LanesPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LanesPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LanesPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
