import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile {
  name: string = 'Наталія Денисенко';
  age: number = 44;
  profession: string = 'Frontend-розробник';
  city: string = 'Київ';
}
