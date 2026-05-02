import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinanceService } from '../../core/services/finance';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-finances',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './finances.html',
  styleUrl: './finances.scss'
})
export class Finances implements OnInit {
  bilan: any;
  annees: string[] = [];
  anneeSelectionnee = '2024-2025';

  // Camembert recettes
  pieRecettesData: ChartData<'pie'> = { labels: [], datasets: [{ data: [], backgroundColor: ['#16a34a','#2563eb','#0ea5e9','#d97706','#8b5cf6'] }] };
  pieOptions: ChartConfiguration['options'] = { responsive: true, plugins: { legend: { position: 'bottom' } } };

  // Camembert dépenses
  pieDepensesData: ChartData<'pie'> = { labels: [], datasets: [{ data: [], backgroundColor: ['#dc2626','#ef4444','#f87171','#fca5a5','#fee2e2'] }] };

  // Courbe comparaison
  barBilanData: ChartData<'bar'> = { labels: ['Recettes', 'Dépenses'], datasets: [{ label: 'Montant (DT)', data: [], backgroundColor: ['#16a34a','#dc2626'] }] };
  barOptions: ChartConfiguration['options'] = { responsive: true, plugins: { legend: { display: false } } };

  constructor(private service: FinanceService) {}

  ngOnInit() {
    this.service.getAnnees().subscribe(a => this.annees = a);
    this.chargerBilan();
  }

  chargerBilan() {
    this.service.getBilan(this.anneeSelectionnee).subscribe(b => {
      this.bilan = b;
      this.buildCharts();
    });
  }

  changerAnnee(annee: string) {
    this.anneeSelectionnee = annee;
    this.chargerBilan();
  }

  buildCharts() {
    this.pieRecettesData = {
      labels: this.bilan.recettes.map((r: any) => r.type),
      datasets: [{ data: this.bilan.recettes.map((r: any) => r.montant), backgroundColor: ['#16a34a','#2563eb','#0ea5e9','#d97706','#8b5cf6'] }]
    };

    this.pieDepensesData = {
      labels: this.bilan.depenses.map((d: any) => d.type),
      datasets: [{ data: this.bilan.depenses.map((d: any) => d.montant), backgroundColor: ['#dc2626','#ef4444','#f87171','#fca5a5','#fee2e2','#fecaca','#fcd0d0'] }]
    };

    this.barBilanData = {
      labels: ['Recettes', 'Dépenses'],
      datasets: [{ label: 'Montant (DT)', data: [this.bilan.totalRecettes, this.bilan.totalDepenses], backgroundColor: ['#16a34a','#dc2626'] }]
    };
  }

  getSoldeClass(): string {
    if (!this.bilan) return '';
    return this.bilan.solde >= 0 ? 'green' : 'red';
  }
}
export { Finances as default };
