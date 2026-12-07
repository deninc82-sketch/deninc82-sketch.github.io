import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '[appOnlyNumbers]',
  standalone: true
})
export class OnlyNumbers {
  private el = inject(ElementRef);

  @HostListener('input', ['$event']) onInput(event: Event) {
    const inputElement = this.el.nativeElement as HTMLInputElement;
    // Залишаємо виключно цифри 0-9, все інше видаляємо
    const cleanedValue = inputElement.value.replace(/[^0-9]/g, '');

    if (inputElement.value !== cleanedValue) {
      inputElement.value = cleanedValue;
    }
  }
}
