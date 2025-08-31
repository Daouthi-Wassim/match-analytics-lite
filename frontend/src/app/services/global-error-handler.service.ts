import { Injectable, ErrorHandler } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    console.error('Global error occurred:', error);
    
    let userMessage = 'An unexpected error occurred. Please try again.';
    
    if (error?.status === 404) {
      userMessage = 'Requested data not found.';
    } else if (error?.status === 500) {
      userMessage = 'Server error. Please try again later.';
    } else if (error?.status === 0) {
      userMessage = 'Cannot connect to server. Please check your connection.';
    }
    
    alert(userMessage);
  }
}
