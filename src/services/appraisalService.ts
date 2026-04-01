import { apiClient } from './apiClient';
import type { SectionOneData, ApiResponse } from '../types/appraisal.types';

export const getSectionOne = async (employeeId: string): Promise<SectionOneData> => {
  // We type the Axios response to match the ApiResponse wrapper
  const response = await apiClient.get<ApiResponse>(`/appraisal/section1/${employeeId}`);
  
  // Return just the actual employee data payload
  return response.data.data; 
};