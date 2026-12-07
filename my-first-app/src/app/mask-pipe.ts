import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask',
  standalone: true
})
export class MaskPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) {
      return '';
    }
    if (value.length <= 4) {
      return value;
    }
    const visiblePart = value.slice(-4);
    const maskedPart = '*'.repeat(value.length - 4);
    return maskedPart + visiblePart;
  }
}
