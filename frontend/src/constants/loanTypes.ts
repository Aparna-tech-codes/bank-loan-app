
export type LoanTypeCode =
  | "PERSONAL"
  | "HOME"
  | "BUSINESS"
  | "GOLD"
  | "VEHICLE"
  | "CASH_CREDIT"
  | "HYPOTHECATION"
  | "NAZAR_GAHAN"
  | "INDUSTRIAL_NAZAR_GAHAN"
  | "VEHICLE_TRANSFER"
  | "BUSINESS_VEHICLE"
  | "AGRICULTURE"
  | "AGRICULTURE_LOAN"
  | "STAFF_LOAN"
  | "WAGE_LOAN"
  | "MORTGAGE_LOAN";

export interface LoanType {
  code: LoanTypeCode;
  label: {
    en: string;
    mr: string;
  };
  description?: {
    en: string;
    mr: string;
  };
}

export const LOAN_TYPES: LoanType[] = [
  {
    code: "PERSONAL",
    label: {
      en: "Personal Loan",
      mr: "वैयक्तिक कर्ज",
    },
  },
  {
    code: "HOME",
    label: {
      en: "Home Loan",
      mr: "घरकुल कर्ज",
    },
  },
  {
    code: "BUSINESS",
    label: {
      en: "Business Loan",
      mr: "व्यवसाय कर्ज",
    },
  },
  {
    code: "GOLD",
    label: {
      en: "Gold Loan",
      mr: "सोनेतारण कर्ज",
    },
  },
  {
    code: "VEHICLE",
    label: {
      en: "Vehicle Loan",
      mr: "वाहन कर्ज",
    },
  },
  {
    code: "CASH_CREDIT",
    label: {
      en: "Cash Credit",
      mr: "नजरगहाण कॅश क्रेडिट",
    },
  },
  {
    code: "HYPOTHECATION",
    label: {
      en: "Hypothecation Loan",
      mr: "हायरपरचेस",
    },
  },
  {
    code: "NAZAR_GAHAN",
    label: {
      en: "Nazar Gahan",
      mr: "नजरगहाण",
    },
  },
  {
    code: "INDUSTRIAL_NAZAR_GAHAN",
    label: {
      en: "Industrial Nazar Gahan",
      mr: "औद्योगिक नजरगहाण",
    },
  },
  {
    code: "VEHICLE_TRANSFER",
    label: {
      en: "Vehicle Transfer Loan",
      mr: "वाहनतारण",
    },
  },
  {
    code: "BUSINESS_VEHICLE",
    label: {
      en: "Business Vehicle Loan",
      mr: "व्यावसायिक वाहनतारण कर्ज",
    },
  },
  {
    code: "AGRICULTURE",
    label: {
      en: "Agricultural Loan",
      mr: "शेतीपूरक",
    },
  },
  {
    code: "AGRICULTURE_LOAN",
    label: {
      en: "Agriculture Loan",
      mr: "शेतीकर्ज",
    },
  },
  {
    code: "STAFF_LOAN",
    label: {
      en: "Staff Loan",
      mr: "स्टाफ पगारतारण",
    },
  },
  {
    code: "WAGE_LOAN",
    label: {
      en: "Wage Loan",
      mr: "लवादी कर्ज",
    },
  },
  {
    code: "MORTGAGE_LOAN",
    label: {
      en: "Mortgage Loan",
      mr: "मालगहाण कर्ज",
    },
  },
];
