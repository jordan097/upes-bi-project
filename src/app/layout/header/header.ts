import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EtudiantService } from '../../core/services/etudiant';
import { EnseignantService } from '../../core/services/enseignant';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {
  recherche = '';
  resultats: any[] = [];
  afficherResultats = false;
  etudiants: any[] = [];
  enseignants: any[] = [];

  constructor(
    private etudiantService: EtudiantService,
    private enseignantService: EnseignantService,
    private router: Router
  ) {}

  ngOnInit() {
    this.etudiantService.getAll().subscribe(e => this.etudiants = e);
    this.enseignantService.getAll().subscribe(e => this.enseignants = e);
  }

  rechercherGlobal() {
    if (this.recherche.length < 2) {
      this.resultats = [];
      this.afficherResultats = false;
      return;
    }

    const q = this.recherche.toLowerCase();

    const etudiantsTrouves = this.etudiants
      .filter(e => 
        e.nom?.toLowerCase().includes(q) ||
        e.prenom?.toLowerCase().includes(q) ||
        e.matricule?.toLowerCase().includes(q)
      )
      .slice(0, 5)
      .map(e => ({ ...e, type: 'etudiant' }));

    const enseignantsTrouves = this.enseignants
      .filter(e =>
        e.nom?.toLowerCase().includes(q) ||
        e.prenom?.toLowerCase().includes(q) ||
        e.matricule?.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map(e => ({ ...e, type: 'enseignant' }));

    this.resultats = [...etudiantsTrouves, ...enseignantsTrouves];
    this.afficherResultats = true;
  }

  selectionner(item: any) {
    this.afficherResultats = false;
    this.recherche = '';
    if (item.type === 'etudiant') {
      this.router.navigate(['/etudiants', item.id]);
    } else {
      this.router.navigate(['/enseignants']);
    }
  }

  fermerResultats() {
    setTimeout(() => this.afficherResultats = false, 200);
  }
}