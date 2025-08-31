import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { ErrorHandler, importProvidersFrom } from '@angular/core';
import { AppComponent } from './app/app.component';
import { GlobalErrorHandler } from './app/services/global-error-handler.service';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    { provide: ErrorHandler, useClass: GlobalErrorHandler }
  ]
}).catch(err => console.error(err));