import { Component } from '@angular/core';
import { MapButton } from '../map-button/map-button';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [MapButton],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css'
})
export class Contacts {
  isSubmitted = false;

  onSubmit(event: Event) {
    event.preventDefault();
    this.isSubmitted = true;
  }
}
