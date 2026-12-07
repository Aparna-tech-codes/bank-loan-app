import { EmploymentType } from "./employment-type.enum";

export interface EmploymentInfo {
  employmentType: EmploymentType;

  companyName: string;

  designation: string;

  employeeId?: string;

  monthlyIncome: number;

  yearlyIncome: number;

  workExperience: number;

  officeEmail?: string;

  officePhone?: string;
}