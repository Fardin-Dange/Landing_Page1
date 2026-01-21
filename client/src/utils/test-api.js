// Test API configuration
import { partnerAPI } from './api.js';

export const testAPI = () => {
  console.log('Testing API Configuration...');
  console.log('Current hostname:', window.location.hostname);
  console.log('API Base URL:', import.meta.env.VITE_API_URL || 'http://localhost:5000');
  
  // Test partner API
  partnerAPI.apply({
    companyName: 'Test Company',
    name: 'Test User',
    email: 'test@example.com',
    message: 'Test application'
  }).then(response => {
    console.log('✅ API Test Success:', response);
  }).catch(error => {
    console.error('❌ API Test Failed:', error);
  });
};

// Run test if in development
if (window.location.hostname === 'localhost') {
  testAPI();
}
