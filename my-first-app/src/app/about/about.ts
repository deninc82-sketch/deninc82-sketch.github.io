import { Component } from '@angular/core';
import { MapButton } from '../map-button/map-button';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [MapButton],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  companyName = 'TechNova Solutions';
  description = 'Ми розробляємо сучасні вебзастосунки на Angular та допомагаємо бізнесу переходити в онлайн.';
}
