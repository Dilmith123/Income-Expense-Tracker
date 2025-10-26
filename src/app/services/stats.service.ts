/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GraphDTO } from '../models/graph.model';
import { StatsDTO } from '../models/stats.model';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private baseUrl = 'http://localhost:8080/api/stats'; // Adjust based on your backend URL

  constructor(private http: HttpClient) { }

  getChartData(): Observable<GraphDTO> {
    return this.http.get<GraphDTO>(`${this.baseUrl}/chart`);
  }

  getStats(): Observable<StatsDTO> {
    return this.http.get<StatsDTO>(`${this.baseUrl}`);
  }
}*/

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GraphDTO } from '../models/graph.model';
import { StatsDTO } from '../models/stats.model';

const BASIC_URL = "http://localhost:8080/";

@Injectable({
  providedIn: 'root'
})

export class StatsService {
  
  constructor(private http: HttpClient) { }

  getChartData(): Observable<GraphDTO> {
    return this.http.get<GraphDTO>(BASIC_URL + "api/stats/chart");
  }

  getStats(): Observable<StatsDTO> {
    return this.http.get<StatsDTO>(BASIC_URL + "api/stats");
  }
}
