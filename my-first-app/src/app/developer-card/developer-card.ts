import { Component } from '@angular/core';

@Component({
  selector: 'app-developer-card',
  standalone: true,
  imports: [],
  templateUrl: './developer-card.html',
  styleUrl: './developer-card.css'
})
export class DeveloperCard {
  username = 'Олексій';
  role = 'Frontend Developer';
  avatarUrl = 'https://angular.dev';
  isOnline = true;
  skillsCount = 5;
}
