import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EtudiantService {
  private api = 'http://localhost:8080/api/etudiants';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  getStats(): Observable<any> {
    return this.http.get<any>(`${this.api}/stats`);
  }

  getByStatut(s: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/statut/${s}`);
  }
}