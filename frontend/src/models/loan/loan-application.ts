import { BusinessInfo } from "./business";
import { EmploymentInfo } from "./employment";
import { GoldDetails } from "./gold";
import { LoanDocument } from "./loan-document";
import { LoanPurpose } from "./loan-purpose.enum";
import { LoanStatus } from "./loan-status.enum";
import { LoanType } from "./loan-type.enum";
import { PersonalInfo } from "./personal";

export interface LoanApplication {
  id: string;

  applicationNumber?: string;

  bank: string;

  loanType: LoanType;

  purpose: LoanPurpose;

  status: LoanStatus;

  requestedAmount: number;

  tenureMonths: number;

  personal: PersonalInfo;

  employment?: EmploymentInfo;

  business?: BusinessInfo;

  gold?: GoldDetails;

  documents: LoanDocument[];

  createdAt: Date;

  updatedAt: Date;

  submittedAt?: Date;
}