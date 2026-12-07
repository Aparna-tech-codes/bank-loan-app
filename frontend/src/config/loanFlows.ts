
export type LoanStep =
  | "personalInfo"
  | "employment"
  | "loanDetails"
  | "financials"
  | "businessInfo"
  | "goldDetails"
  | "propertyDetails"
  | "vehicleDetails"
  | "agricultureDetails"
  | "employeeDetails"
  | "securityDetails"
  | "documents"
  | "review";

export const loanFlows: Record<string, LoanStep[]> = {
  // ==========================================
  // HDFC / ICICI / SBI
  // ==========================================

  personal: [
    "personalInfo",
    "employment",
    "loanDetails",
    "financials",
    "documents",
    "review",
  ],

  home: [
    "personalInfo",
    "employment",
    "loanDetails",
    "financials",
    "propertyDetails",
    "documents",
    "review",
  ],

  business: [
    "personalInfo",
    "businessInfo",
    "loanDetails",
    "financials",
    "securityDetails",
    "documents",
    "review",
  ],

  gold: [
    "personalInfo",
    "goldDetails",
    "loanDetails",
    "documents",
    "review",
  ],

  vehicle: [
    "personalInfo",
    "employment",
    "loanDetails",
    "vehicleDetails",
    "financials",
    "documents",
    "review",
  ],

  // ==========================================
  // PALUS SAHAKARI BANK
  // ==========================================

  cash_credit: [
    "personalInfo",
    "businessInfo",
    "loanDetails",
    "financials",
    "securityDetails",
    "documents",
    "review",
  ],

  hypothecation: [
    "personalInfo",
    "businessInfo",
    "loanDetails",
    "securityDetails",
    "financials",
    "documents",
    "review",
  ],

  nazar_gahan: [
    "personalInfo",
    "loanDetails",
    "propertyDetails",
    "securityDetails",
    "financials",
    "documents",
    "review",
  ],

  industrial_nazar_gahan: [
    "personalInfo",
    "businessInfo",
    "loanDetails",
    "propertyDetails",
    "securityDetails",
    "financials",
    "documents",
    "review",
  ],

  vehicle_transfer: [
    "personalInfo",
    "loanDetails",
    "vehicleDetails",
    "securityDetails",
    "documents",
    "review",
  ],

  business_vehicle: [
    "personalInfo",
    "businessInfo",
    "loanDetails",
    "vehicleDetails",
    "financials",
    "documents",
    "review",
  ],

  agriculture: [
    "personalInfo",
    "agricultureDetails",
    "loanDetails",
    "financials",
    "securityDetails",
    "documents",
    "review",
  ],

  agriculture_loan: [
    "personalInfo",
    "agricultureDetails",
    "loanDetails",
    "financials",
    "documents",
    "review",
  ],

  staff_loan: [
    "personalInfo",
    "employeeDetails",
    "loanDetails",
    "financials",
    "documents",
    "review",
  ],

  wage_loan: [
    "personalInfo",
    "employeeDetails",
    "loanDetails",
    "financials",
    "documents",
    "review",
  ],

  mortgage_loan: [
    "personalInfo",
    "loanDetails",
    "propertyDetails",
    "securityDetails",
    "financials",
    "documents",
    "review",
  ],
};
