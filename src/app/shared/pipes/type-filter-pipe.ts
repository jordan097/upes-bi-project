import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'typeFilter',
  standalone: true
})
export class TypeFilterPipe implements PipeTransform {
  transform(salles: any[], type: string): number {
    if (!salles) return 0;
    return salles.filter(s => s.type === type).length;
  }
}