import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profil.html',
  styleUrl: './profil.scss'
})
export class Profil implements OnInit {
  etudiant: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.http.get(`http://localhost:8080/api/etudiants/${id}`)
        .subscribe((e: any) => {
          this.etudiant = e;
          this.cdr.detectChanges();
        });
    }
  }

  retour() {
    this.router.navigate(['/etudiants']);
  }

  getAge(): number {
    if (!this.etudiant?.dateNaissance) return 0;
    const diff = Date.now() - new Date(this.etudiant.dateNaissance).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
  }
}