export interface Authority {
  name: string;
  fromDate: string;
  toDate: string;
}

export interface SectionOneData {
  employeeId: string;
  employeeName: string;
  yearOfAppointment: number;
  dateOfBirth: string;
  presentPost: string;
  presentLocation: string;
  periodWorked: string;
  appraisalPeriod: string; // Changed from object to string
  forwarderAuthority: Authority; // Flattened
  approverAuthority: Authority; // Flattened
  reviewingAuthority: Authority; // Flattened
}

// Added this to handle the backend's wrapper object
export interface ApiResponse {
  success: boolean;
  message: string;
  data: SectionOneData;
}