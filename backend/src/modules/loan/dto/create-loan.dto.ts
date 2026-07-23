export class CreateLoanDto {
  bankCode!: string;
  loanType!: string;

  fullName!: string;
  email!: string;
  mobile!: string;
  dob!: Date;

  currentAddress!: string;
  permanentAddress!: string;

  employmentType!: string;

  companyName?: string;
  businessName?: string;

 income?: string;
turnover?: string;
goldWeight?: string;

  goldType?: string;

  photo?: string;
  idProof?: string;
  addressProof?: string;
  incomeProof?: string;
}