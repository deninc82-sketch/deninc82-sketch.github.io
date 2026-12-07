import { Component } from '@angular/core';

@Component({
  selector: 'app-map-button',
  standalone: true,
  imports: [],
  templateUrl: './map-button.html',
  styleUrl: './map-button.css'
})
export class MapButton {
  showMap = false;

  toggleMap() {
    this.showMap = !this.showMap;
  }
}
