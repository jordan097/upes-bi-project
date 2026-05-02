import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnseignantService } from '../../core/services/enseignant';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-enseignants',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './enseignants.html',
  styleUrl: './enseignants.scss'
})
export class Enseignants implements OnInit {
  stats: any;
  enseignants: any[] = [];

  // Camembert grades
  pieData: ChartData<'pie'> = {
    labels: [],
    datasets: [{ data: [], backgroundColor: ['#2563eb','#16a34a','#d97706'] }]
  };
  pieOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  };

  // Barres départements
  barData: ChartData<'bar'> = {
    labels: [],
    datasets: [{
      label: 'Enseignants',
      data: [],
      backgroundColor: '#8b5cf6'
    }]
  };
  barOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: { legend: { display: false } }
  };

  constructor(private service: EnseignantService) {}

  ngOnInit() {
    this.service.getStats().subscribe(s => {
      this.stats = s;
      this.buildCharts();
    });
    this.service.getAll().subscribe(e => this.enseignants = e);
  }

  buildCharts() {
    this.pieData = {
      labels: this.stats.parGrade.map((x: any) => x[0]),
      datasets: [{
        data: this.stats.parGrade.map((x: any) => x[1]),
        backgroundColor: ['#2563eb','#16a34a','#d97706']
      }]
    };

    this.barData = {
      labels: this.stats.parDepartement.map((x: any) => x[0]),
      datasets: [{
        label: 'Enseignants',
        data: this.stats.parDepartement.map((x: any) => x[1]),
        backgroundColor: '#8b5cf6'
      }]
    };
  }

  getGrade(grade: string): number {
    const found = this.stats?.parGrade?.find((x: any) => x[0] === grade);
    return found ? found[1] : 0;
  }
}
export { Enseignants as default };
