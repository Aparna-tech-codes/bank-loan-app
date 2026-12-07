
import type { LoanTypeCode } from "@/constants/loanTypes";

type BankLoanConfiguration = {
  bankName: string;
  supportedLoanTypes: LoanTypeCode[];
};

export const BANK_LOAN_CONFIG: Record<
  string,
  BankLoanConfiguration
> = {
  hdfc: {
    bankName: "HDFC Bank",
    supportedLoanTypes: [
      "PERSONAL",
      "HOME",
      "BUSINESS",
      "GOLD",
      "VEHICLE",
    ],
  },

  icici: {
    bankName: "ICICI Bank",
    supportedLoanTypes: [
      "PERSONAL",
      "HOME",
      "BUSINESS",
      "GOLD",
      "VEHICLE",
    ],
  },

  sbi: {
    bankName: "State Bank of India",
    supportedLoanTypes: [
      "PERSONAL",
      "HOME",
      "BUSINESS",
      "GOLD",
      "VEHICLE",
    ],
  },

  palus: {
    bankName: "Palus Sahakari Bank",
    supportedLoanTypes: [
      "CASH_CREDIT",
      "HYPOTHECATION",
      "NAZAR_GAHAN",
      "INDUSTRIAL_NAZAR_GAHAN",
      "VEHICLE_TRANSFER",
      "BUSINESS_VEHICLE",
      "AGRICULTURE",
      "AGRICULTURE_LOAN",
      "STAFF_LOAN",
      "WAGE_LOAN",
      "MORTGAGE_LOAN",
    ],
  },
};
