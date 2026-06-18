import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IncidentRecord } from '../models/incident-record.model';

@Injectable({
  providedIn: 'root'
})
export class IncidentRecordService {

  private apiUrl = 'http://localhost:8096/api/safety-violations';

  constructor(private http: HttpClient) {}

  registerAssessment(entry: IncidentRecord): Observable<IncidentRecord> {
      
   return {} as Observable<IncidentRecord>;
   
  }

  getAllAssessments(): Observable<IncidentRecord[]> {
      
    return {} as Observable<IncidentRecord[]>;
    
  }

  getAssessmentById(id: number): Observable<IncidentRecord> {
      
   return {} as Observable<IncidentRecord>;
   
  }

  reviseEntry(id: number, updated: IncidentRecord): Observable<IncidentRecord> {
      
   return {} as Observable<IncidentRecord>;
   
  }

  removeAssessment(id: number): Observable<string> {
   
    return {} as Observable<string>;
    
  }
}
