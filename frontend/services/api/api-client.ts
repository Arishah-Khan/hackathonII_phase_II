import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Helper function to get backend-compatible JWT based on NextAuth session
export async function getBackendCompatibleJwt(): Promise<string | null> {
  // Get a backend-compatible JWT from our server-side API route
  try {
    const response = await fetch('/api/auth/get-backend-jwt');
    if (response.ok) {
      const data = await response.json();
      return data.token;
    }
    return null;
  } catch (error) {
    console.error('Error getting backend-compatible JWT:', error);
    return null;
  }
}

export default apiClient;