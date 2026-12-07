export class CreateLoanDto {

    userId!: string;

  // -----------------------------
  // BANK / LOAN
  // -----------------------------

  bankCode!: string;

  loanType!: string;



  // -----------------------------
  // PERSONAL INFORMATION
  // -----------------------------

  fullName!: string;

  email!: string;

  mobile!: string;

  dob!: string;


  currentAddress!: string;

  permanentAddress!: string;


  // -----------------------------
  // EMPLOYMENT
  // -----------------------------

  employmentType!: string;

  companyName?: string;

  businessName?: string;

  income?: string;

  turnover?: string;


  // -----------------------------
  // GOLD LOAN
  // -----------------------------

  goldWeight?: string;

  goldType?: string;


  // -----------------------------
  // DOCUMENTS
  // -----------------------------

  photo?: string;

  idProof?: string;

  addressProof?: string;

  incomeProof?: string;
}