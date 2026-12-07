import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MapButton } from './map-button';

describe('MapButton', () => {
  let component: MapButton;
  let fixture: ComponentFixture<MapButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapButton],
    }).compileComponents();

    fixture = TestBed.createComponent(MapButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
