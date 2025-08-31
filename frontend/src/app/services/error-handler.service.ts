import { Injectable, ErrorHandler, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class GlobalErrorHandler implements ErrorHandler {
  
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
  
  handleError(error: any): void {
    console.error('Global error caught:', error);
    
    // Only show UI error messages in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.showErrorMessage(this.getErrorMessage(error));
    }
  }

  private getErrorMessage(error: any): string {
    if (error?.error?.message) {
      return error.error.message;
    }
    
    if (error?.message) {
      return error.message;
    }
    
    if (error?.status) {
      switch (error.status) {
        case 0:
          return 'Unable to connect to the server. Please check your internet connection.';
        case 404:
          return 'The requested resource was not found.';
        case 500:
          return 'Internal server error. Please try again later.';
        default:
          return `Server error (${error.status}). Please try again later.`;
      }
    }
    
    return 'An unexpected error occurred. Please try again later.';
  }

  private showErrorMessage(message: string): void {
    // Only run in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    // Create and show error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.innerHTML = `
      <div class="error-content">
        <span class="error-icon">⚠️</span>
        <span class="error-text">${message}</span>
        <button class="error-close" onclick="this.parentElement.parentElement.remove()">×</button>
      </div>
    `;
    
    // Add styles if not already present
    if (!document.getElementById('error-styles')) {
      const style = document.createElement('style');
      style.id = 'error-styles';
      style.textContent = `
        .error-notification {
          position: fixed;
          top: 20px;
          right: 20px;
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
          border-radius: 4px;
          padding: 12px;
          max-width: 400px;
          z-index: 10000;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          animation: slideIn 0.3s ease-out;
        }
        
        .error-content {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .error-icon {
          font-size: 16px;
        }
        
        .error-text {
          flex: 1;
          font-size: 14px;
        }
        
        .error-close {
          background: none;
          border: none;
          font-size: 18px;
          cursor: pointer;
          color: #721c24;
          padding: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .error-close:hover {
          background: rgba(114, 28, 36, 0.1);
          border-radius: 2px;
        }
        
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(errorDiv);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.remove();
      }
    }, 5000);
  }
}