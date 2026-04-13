import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FlightService {

  // 👉 Replace with your backend API
  apiUrl = 'https://localhost:5001/api/flights';

  constructor(private http: HttpClient) {}

  getFlights(search: any): Observable<any[]> {
    return this.http.post<any[]>(this.apiUrl, search);
  }
}