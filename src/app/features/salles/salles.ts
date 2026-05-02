import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalleService } from '../../core/services/salle';
import { TypeFilterPipe } from '../../shared/pipes/type-filter-pipe';

@Component({
  selector: 'app-salles',
  standalone: true,
  imports: [CommonModule, TypeFilterPipe],
  templateUrl: './salles.html',
  styleUrl: './salles.scss'
})
export class Salles implements OnInit {
  salles: any[] = [];
  totalCapacite = 0;
  typeStats: any[] = [];

  constructor(private service: SalleService) {}

  ngOnInit() {
    this.service.getAll().subscribe(s => {
      this.salles = s;
      this.totalCapacite = s.reduce((acc, salle) => acc + (salle.capacite || 0), 0);
      this.calculerTypeStats();
    });
  }

  calculerTypeStats() {
    const types: any = {};
    this.salles.forEach(s => {
      types[s.type] = (types[s.type] || 0) + 1;
    });
    this.typeStats = Object.entries(types).map(([type, count]) => ({ type, count }));
  }
}
export { Salles as default };
