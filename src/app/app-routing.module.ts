import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssessmentDashboardComponent } from './components/assessment-dashboard/assessment-dashboard.component';
import { RegisterAssessmentComponent } from './components/register-assessment/register-assessment.component';
import { AssessmentDetailsComponent } from './components/assessment-details/assessment-details.component';
import { ReviseAssessmentComponent } from './components/revise-assessment/revise-assessment.component';

export const routes: Routes = [

//Fill the code here

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
