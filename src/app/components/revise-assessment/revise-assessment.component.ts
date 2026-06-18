import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IncidentRecord } from 'src/app/models/incident-record.model';
import { IncidentRecordService } from 'src/app/services/incident-record.service';

@Component({
  selector: 'app-revise-assessment',
  templateUrl: './revise-assessment.component.html',
  styleUrls: ['./revise-assessment.component.css']
})
export class ReviseAssessmentComponent implements OnInit {

  entryId: number = 0;
  error: string = '';
  success: string = '';

  formModel = {
    projectName: '',
    country: '',
    siteLocation: '',
    riskLevel: '',
    workerCount: <number | null>null,
    inspectionDate: '',
    status: ''
  };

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

  onSubmit(): void {
    
    //Fill the code here
    
  }

  onCancel(): void {
   
   //Fill the code here
   
  }
}
