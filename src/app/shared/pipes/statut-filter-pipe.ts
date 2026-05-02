import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statutFilter',
  standalone: true
})
export class StatutFilterPipe implements PipeTransform {
  transform(parStatut: any[], statut: string): number {
    if (!parStatut) return 0;
    const found = parStatut.find((x: any) => x[0] === statut);
    return found ? found[1] : 0;
  }
}