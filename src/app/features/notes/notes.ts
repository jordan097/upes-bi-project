import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../../core/services/etudiant';
import { StatutFilterPipe } from '../../shared/pipes/statut-filter-pipe';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, StatutFilterPipe, BaseChartDirective],
  templateUrl: './notes.html',
  styleUrl: './notes.scss'
})
export class Notes implements OnInit {
  etudiants: any[] = [];
  stats: any;

  // Camembert statuts
  pieData: ChartData<'pie'> = {
    labels: [],
    datasets: [{ data: [], backgroundColor: ['#16a34a','#2563eb','#dc2626','#d97706'] }]
  };
  pieOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  };

  // Barres réussite par filière
  barData: ChartData<'bar'> = {
    labels: [],
    datasets: [{
      label: 'Étudiants',
      data: [],
      backgroundColor: '#16a34a'
    }]
  };
  barOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { display: false } }
  };

  constructor(private service: EtudiantService) {}

  ngOnInit() {
    this.service.getAll().subscribe(e => this.etudiants = e);
    this.service.getStats().subscribe(s => {
      this.stats = s;
      this.buildCharts();
    });
  }

  buildCharts() {
    this.pieData = {
      labels: this.stats.parStatut.map((x: any) => x[0]),
      datasets: [{
        data: this.stats.parStatut.map((x: any) => x[1]),
        backgroundColor: ['#16a34a','#2563eb','#dc2626','#d97706']
      }]
    };

    this.barData = {
      labels: this.stats.parFiliere.map((x: any) => x[0]),
      datasets: [{
        label: 'Étudiants',
        data: this.stats.parFiliere.map((x: any) => x[1]),
        backgroundColor: '#16a34a'
      }]
    };
  }

  getTauxReussite(): number {
    if (!this.stats) return 0;
    const total = this.stats.total;
    const abandons = this.stats.parStatut?.find((x: any) => x[0] === 'abandonne')?.[1] || 0;
    return Math.round(((total - abandons) / total) * 100);
  }

  getTauxAbandon(): number {
    if (!this.stats) return 0;
    const abandons = this.stats.parStatut?.find((x: any) => x[0] === 'abandonne')?.[1] || 0;
    return Math.round((abandons / this.stats.total) * 100);
  }
}
export { Notes as default };
