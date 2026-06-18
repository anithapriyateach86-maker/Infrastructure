import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AssessmentDashboardComponent } from './components/assessment-dashboard/assessment-dashboard.component';
import { RegisterAssessmentComponent } from './components/register-assessment/register-assessment.component';
import { AssessmentDetailsComponent } from './components/assessment-details/assessment-details.component';
import { ReviseAssessmentComponent } from './components/revise-assessment/revise-assessment.component';
import { RemovalConfirmComponent } from './components/removal-confirm/removal-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    AssessmentDashboardComponent,
    RegisterAssessmentComponent,
    AssessmentDetailsComponent,
    ReviseAssessmentComponent,
    RemovalConfirmComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
