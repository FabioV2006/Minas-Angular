import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Mina } from '../model/mina';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RosasMinaService {
  private apiUrl = 'http://localhost:8080/api/minas';

  constructor(private http: HttpClient) { }

  registrarMina(mina: Mina): Observable<Mina> {
    return this.http.post<Mina>(this.apiUrl, mina);
  }

  listarMinas(): Observable<Mina[]> {
    return this.http.get<Mina[]>(this.apiUrl);
  }
}
