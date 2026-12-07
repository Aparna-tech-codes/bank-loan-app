
import { notFound } from "next/navigation";

import { LoanProvider } from "@/context/LoanContext";
import { BANK_LOAN_CONFIG } from "@/config/bankLoanConfig";
import { LoanType } from "@/models/loan/loan-type.enum";

import LoanFlowPage from "./LoanFlowPage";

interface PageProps {
  params: Promise<{
    bank: string;
    type: string;
  }>;
}

export default async function LoanPage({ params }: PageProps) {
  const { bank, type } = await params;

  const bankCode = bank.toLowerCase();
  const loanTypeValue = type.toLowerCase();

  // Confirm that the bank exists.
  const bankConfig = BANK_LOAN_CONFIG[bankCode];

  if (!bankConfig) {
    notFound();
  }

  // Confirm that the URL contains a valid loan type.
  const loanType = Object.values(LoanType).find(
    (value) => value === loanTypeValue,
  );

  if (!loanType) {
    notFound();
  }

  // Confirm that this bank offers the selected loan type.
  const isSupported = bankConfig.supportedLoanTypes.some(
    (code) => code.toLowerCase() === loanType,
  );

  if (!isSupported) {
    notFound();
  }

  return (
    <LoanProvider bank={bankCode} loanType={loanType}>
      <LoanFlowPage />
    </LoanProvider>
  );
}
