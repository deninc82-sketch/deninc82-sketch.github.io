import { Component, signal } from '@angular/core';
import { TruncatePipe } from './truncate-pipe';
import { MaskPipe } from './mask-pipe';
import { Highlight } from './highlight';
import { OnlyNumbers } from './only-numbers';
import { CustomCounter } from './custom-counter/custom-counter';
import { Navbar } from './navbar/navbar';
import { UserProfile } from './user-profile/user-profile';
import { DeveloperCard } from './developer-card/developer-card';
import { Header } from './header/header';
import { DetailsToggle } from './details-toggle/details-toggle';
import { OrderTracker } from './order-tracker/order-tracker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    TruncatePipe,
    MaskPipe,
    Highlight,
    OnlyNumbers,
    CustomCounter,
    Navbar,
    UserProfile,
    DeveloperCard,
    Header,
    DetailsToggle,
    OrderTracker
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'my-first-app';

  // Дані для Уроку #43 (Пайпи)
  longDescription = 'Angular — це потужний сучасний фреймворк від Google для створення швидких односторінкових вебзастосунків.';
  cardNumber = '4149499100001234';
  phoneNumber = '+380671234567';

  // Дані для Уроку #41
  parentCount = signal(10);
  simpleCount = 5;
}
