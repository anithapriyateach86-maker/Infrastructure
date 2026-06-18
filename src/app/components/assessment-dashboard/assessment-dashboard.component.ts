import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IncidentRecord } from 'src/app/models/incident-record.model';
import { IncidentRecordService } from 'src/app/services/incident-record.service';

@Component({
  selector: 'app-assessment-dashboard',
  templateUrl: './assessment-dashboard.component.html',
  styleUrls: ['./assessment-dashboard.component.css']
})
export class AssessmentDashboardComponent implements OnInit {

  entries: IncidentRecord[] = [];
  allEntries: IncidentRecord[] = [];
  searchText: string = '';
  selectedCountry: string = 'All';
  error: string = '';
  successMessage: string = '';
  showRemoveModal: boolean = false;
  entryToRemove: IncidentRecord | null = null;

  constructor(
    private recordService: IncidentRecordService,
    private router: Router
  ) {}

  ngOnInit(): void {
    
    //Fill the code here
  }

  loadAssessments(): void {
    
    //Fill the code here
    
  }

  applyFilters(): void {
    
    //Fill the code here
    
  }

  openRemoveModal(entry: IncidentRecord): void {
   
   //Fill the code here
   
  }

  onRemoveConfirmed(): void {
    
    //Fill the code here
    
  }

  onRemoveCancelled(): void {
    
    //Fill the code here
    
  }

  viewDetails(id: number): void {
   
   //Fill the code here
   
  }

  reviseAssessment(id: number): void {
  
   //Fill the code here
  
  }
}
