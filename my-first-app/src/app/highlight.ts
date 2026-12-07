import { Directive, ElementRef, HostListener, Renderer2, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class Highlight {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  // Вхідний параметр із кольором за замовчуванням 'yellow'
  appHighlight = input<string>('yellow');

  @HostListener('mouseenter') onMouseEnter() {
    const color = this.appHighlight() || 'yellow';
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', color);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', 'transparent');
  }
}