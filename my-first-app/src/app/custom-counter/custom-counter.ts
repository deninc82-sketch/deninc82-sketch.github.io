import { Component, model } from '@angular/core';

@Component({
  selector: 'app-custom-counter',
  standalone: true,
  imports: [],
  template: `
    <div style="border: 1px dashed #666; padding: 12px; border-radius: 6px; margin-top: 8px;">
      <p>Поточне значення: {{ count() }}</p>
      <button (click)="increment()">Збільшити (+1)</button>
    </div>
  `,
  styleUrl: './custom-counter.css'
})
export class CustomCounter {
  // Оголошуємо модель (вхідне значення за замовчуванням: 0)
  count = model<number>(0);

  increment() {
    // Оновлюємо значення сигналу. Батьківський компонент автоматично дізнається про зміни!
    this.count.update(value => value + 1);
  }
}
