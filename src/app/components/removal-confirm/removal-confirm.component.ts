import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IncidentRecord } from 'src/app/models/incident-record.model';

@Component({
  selector: 'app-removal-confirm',
  templateUrl: './removal-confirm.component.html',
  styleUrls: ['./removal-confirm.component.css']
})
export class RemovalConfirmComponent {

  @Input() entry: IncidentRecord | null = null;
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    
    //Fill the code here
    
  }

  onCancel(): void {
    
    //Fill the code here
    
  }
}
