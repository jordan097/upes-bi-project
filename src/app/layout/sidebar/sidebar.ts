import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar implements OnInit, OnDestroy {
  navItems = [
    { path: '/etudiants',   icon: '🎓', label: 'Données étudiants' },
    { path: '/enseignants', icon: '👨‍🏫', label: 'Données enseignants' },
    { path: '/finances',    icon: '💰', label: 'Finances' },
    { path: '/salles',      icon: '🏛️', label: 'Salles / logistique' },
    { path: '/notes',       icon: '📊', label: 'Notes & réussite' },
  ];

  dateActuelle = new Date();
  timer: any;

  ngOnInit() {
    this.timer = setInterval(() => {
      this.dateActuelle = new Date();
    }, 1000);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }

  getJour(): string {
    const jours = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
    return jours[this.dateActuelle.getDay()];
  }
}