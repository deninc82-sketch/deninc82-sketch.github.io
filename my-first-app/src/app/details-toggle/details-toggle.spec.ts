import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailsToggle } from './details-toggle';

describe('DetailsToggle', () => {
  let component: DetailsToggle;
  let fixture: ComponentFixture<DetailsToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsToggle],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsToggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
