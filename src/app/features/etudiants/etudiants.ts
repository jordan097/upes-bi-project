import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EtudiantService } from '../../core/services/etudiant';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-etudiants',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  templateUrl: './etudiants.html',
  styleUrl: './etudiants.scss'
})
export class Etudiants implements OnInit {
  stats: any;
  etudiants: any[] = [];
  etudiantsFiltres: any[] = [];

  filtreNiveau = '';
  filtreStatut = '';
  filtreFiliere = '';
  filieres: string[] = [];
  niveaux = ['L1','L2','L3','M1','M2'];
  statuts = ['inscrit','diplome','abandonne','suspendu'];

  pieData: ChartData<'pie'> = { labels: [], datasets: [{ data: [], backgroundColor: ['#16a34a','#2563eb','#dc2626','#d97706'] }] };
  pieOptions: ChartConfiguration['options'] = { responsive: true, plugins: { legend: { position: 'bottom' } } };

  lineData: ChartData<'line'> = { labels: [], datasets: [{ label: 'Inscriptions', data: [], borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.1)', fill: true, tension: 0.4 }] };
  lineOptions: ChartConfiguration['options'] = { responsive: true, plugins: { legend: { display: false } } };

  barData: ChartData<'bar'> = { labels: [], datasets: [{ label: 'Étudiants', data: [], backgroundColor: '#0ea5e9' }] };
  barOptions: ChartConfiguration['options'] = { responsive: true, plugins: { legend: { display: false } } };

  constructor(
    private service: EtudiantService,
    private router: Router
  ) {}

  ngOnInit() {
    this.service.getStats().subscribe((s: any) => {
      this.stats = s;
      this.buildCharts();
    });
    this.service.getAll().subscribe((e: any[]) => {
      this.etudiants = e;
      this.etudiantsFiltres = e;
      this.filieres = [...new Set(e.map((x: any) => x.filiere?.nom).filter(Boolean))] as string[];
    });
  }

  voirProfil(id: number) {
    this.router.navigate(['/etudiants', id]);
  }

  appliquerFiltres() {
    this.etudiantsFiltres = this.etudiants.filter(e => {
      const matchNiveau = !this.filtreNiveau || e.niveau === this.filtreNiveau;
      const matchStatut = !this.filtreStatut || e.statut === this.filtreStatut;
      const matchFiliere = !this.filtreFiliere || e.filiere?.nom === this.filtreFiliere;
      return matchNiveau && matchStatut && matchFiliere;
    });
  }

  reinitialiserFiltres() {
    this.filtreNiveau = '';
    this.filtreStatut = '';
    this.filtreFiliere = '';
    this.etudiantsFiltres = this.etudiants;
  }

  buildCharts() {
    this.pieData = {
      labels: this.stats.parStatut.map((x: any) => x[0]),
      datasets: [{ data: this.stats.parStatut.map((x: any) => x[1]), backgroundColor: ['#16a34a','#2563eb','#dc2626','#d97706'] }]
    };
    this.lineData = {
      labels: this.stats.parAnnee.map((x: any) => x[0].toString()),
      datasets: [{ label: 'Inscriptions', data: this.stats.parAnnee.map((x: any) => x[1]), borderColor: '#0ea5e9', backgroundColor: 'rgba(14,165,233,0.1)', fill: true, tension: 0.4 }]
    };
    this.barData = {
      labels: this.stats.parFiliere.map((x: any) => x[0]),
      datasets: [{ label: 'Étudiants', data: this.stats.parFiliere.map((x: any) => x[1]), backgroundColor: '#0ea5e9' }]
    };
  }

  getStatut(s: string): number {
    const found = this.stats?.parStatut?.find((x: any) => x[0] === s);
    return found ? found[1] : 0;
  }

  getFiliere(nom: string): number {
    const found = this.stats?.parFiliere?.find((x: any) => x[0] === nom);
    return found ? found[1] : 0;
  }
}