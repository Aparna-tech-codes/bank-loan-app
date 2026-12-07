"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";

import { LoanApplication, LoanType } from "@/models/loan";
import { createLoanApplication } from "@/factories";

interface LoanContextValue {
  // New API
  loan: LoanApplication;
  setLoan: React.Dispatch<
    React.SetStateAction<LoanApplication>
  >;
  resetLoan: (
    bank: string,
    loanType: LoanType
  ) => void;

  // Temporary compatibility
  data: LoanApplication;
  updateData: (
    value: Partial<LoanApplication>
  ) => void;
}

const LoanContext = createContext<
  LoanContextValue | undefined
>(undefined);

interface LoanProviderProps {
  bank: string;
  loanType: LoanType;
  children: ReactNode;
}

export function LoanProvider({
  bank,
  loanType,
  children,
}: LoanProviderProps) {
  const [loan, setLoan] = useState<LoanApplication>(() =>
    createLoanApplication(bank, loanType)
  );

  const resetLoan = (
    bank: string,
    loanType: LoanType
  ) => {
    setLoan(createLoanApplication(bank, loanType));
  };

  const updateData = (
    value: Partial<LoanApplication>
  ) => {
    setLoan((prev) => ({
      ...prev,
      ...value,
      updatedAt: new Date(),
    }));
  };

  const value = useMemo(
    () => ({
      loan,
      setLoan,
      resetLoan,

      // compatibility
      data: loan,
      updateData,
    }),
    [loan]
  );

  return (
    <LoanContext.Provider value={value}>
      {children}
    </LoanContext.Provider>
  );
}

export function useLoanContext() {
  const context = useContext(LoanContext);

  if (!context) {
    throw new Error(
      "useLoanContext must be used inside LoanProvider"
    );
  }

  return context;
}

// Compatibility during migration
export function useLoan() {
  return useLoanContext();
}