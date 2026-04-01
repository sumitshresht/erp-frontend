export interface EmployeeBasicInfo {
  employeeName: string;
  employeeCode: string;
  dateOfAppointment: string;
  dateOfBirth: string;
  presentPost: string;
  presentLocation: string;
}

export interface InitiateAppraisalPayload {
  employeeId: number;
  cycleId: number;
  forwarderId: number;
  approverId: number;
  reviewerId: number;
}