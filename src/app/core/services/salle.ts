import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SalleService {
  private api = 'http://localhost:8080/api/salles';

  constructor(private http: HttpClient) {}

  getAll(): Observable<any[]> { return this.http.get<any[]>(this.api); }
  getStats(): Observable<any> { return this.http.get<any>(`${this.api}/stats`); }
  getByType(type: string): Observable<any[]> { return this.http.get<any[]>(`${this.api}/type/${type}`); }
}