
import { notFound } from "next/navigation";
import BankLoanSelection from "./BankLoanSelection";
import { BANK_LOAN_CONFIG } from "@/config/bankLoanConfig";

type PageProps = {
  params: Promise<{ bank: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export default async function BankPage({
  params,
  searchParams,
}: PageProps) {
  const { bank } = await params;
  const { lang } = await searchParams;

  if (!BANK_LOAN_CONFIG[bank as keyof typeof BANK_LOAN_CONFIG]) {
    notFound();
  }

  const initialLanguage = lang === "mr" ? "mr" : "en";

  return (
    <BankLoanSelection
      bank={bank}
      initialLanguage={initialLanguage}
    />
  );
}
