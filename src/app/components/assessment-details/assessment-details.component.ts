import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IncidentRecord } from 'src/app/models/incident-record.model';
import { IncidentRecordService } from 'src/app/services/incident-record.service';

@Component({
  selector: 'app-assessment-details',
  templateUrl: './assessment-details.component.html',
  styleUrls: ['./assessment-details.component.css']
})
export class AssessmentDetailsComponent implements OnInit {

  entry: IncidentRecord | null = null;
  entryId: number = 0;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recordService: IncidentRecordService
  ) {}

  ngOnInit(): void {
      
    //Fill the code here
  }

  loadDetails(): void {
    
    //Fill the code here
    
  }

  goToDashboard(): void {
    
    //Fill the code here
    
  }
}
