import { useLoanContext } from "@/context/LoanContext";

export function useLoan() {
  return useLoanContext();
}