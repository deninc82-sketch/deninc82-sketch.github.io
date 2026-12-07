import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  username = 'Олексій';
  role = 'Frontend Developer';
  avatarUrl = 'https://angular.dev';
  isLoggedIn = true;
}
