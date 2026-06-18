import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IncidentRecordService } from 'src/app/services/incident-record.service';

@Component({
  selector: 'app-register-assessment',
  templateUrl: './register-assessment.component.html',
  styleUrls: ['./register-assessment.component.css']
})
export class RegisterAssessmentComponent implements OnInit {

  assessmentForm!: FormGroup;
  error: string = '';
  success: string = '';

  constructor(
    private fb: FormBuilder,
    private recordService: IncidentRecordService,
    private router: Router
  ) {
   
  }

  ngOnInit(): void {}

  onSubmit(): void {
    
    //Fill the code here
    
  }


  onCancel(): void {
   
   //Fill the code here
   
  }
}
