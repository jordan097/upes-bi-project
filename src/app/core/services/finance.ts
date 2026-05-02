import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FinanceService {
  private api = 'http://localhost:8080/api/finances';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> { return this.http.get<any[]>(this.api); }
  getBilan(annee: string): Observable<any> { return this.http.get<any>(`${this.api}/bilan/${annee}`); }
  getAnnees(): Observable<string[]> { return this.http.get<string[]>(`${this.api}/annees`); }
}