import {
  LoanApplication,
  LoanPurpose,
  LoanStatus,
  LoanType,
} from "@/models/loan";

export function createLoanApplication(
  bank: string,
  loanType: LoanType
): LoanApplication {
  const now = new Date();

  return {
    id: crypto.randomUUID(),

    applicationNumber: undefined,

    bank,

    loanType,

    purpose: LoanPurpose.PERSONAL,

    status: LoanStatus.DRAFT,

    requestedAmount: 0,

    tenureMonths: 12,

    personal: {
      firstName: "",
      middleName: "",
      lastName: "",

      dateOfBirth: "",

      gender: "",

      contact: {
        email: "",
        mobile: "",
        alternateMobile: "",
      },

      identity: {
        pan: "",
        aadhaar: "",
      },

      address: {
        line1: "",
        line2: "",

        city: "",
        district: "",

        state: "",

        country: "India",

        postalCode: "",
      },
    },

    // Create only when needed
    employment: undefined,

    // Create only when needed
    business: undefined,

    // Create only when needed
    gold: undefined,

    documents: [],

    createdAt: now,

    updatedAt: now,

    submittedAt: undefined,
  };
}