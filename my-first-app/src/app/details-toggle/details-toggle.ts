import { Component } from '@angular/core';

@Component({
  selector: 'app-details-toggle',
  standalone: true,
  imports: [],
  templateUrl: './details-toggle.html',
  styleUrl: './details-toggle.css'
})
export class DetailsToggle {
  isVisible = false;

  toggleDetails() {
    this.isVisible = !this.isVisible;
  }
}
