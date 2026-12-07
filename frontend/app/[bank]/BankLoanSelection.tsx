
"use client";

import Link from "next/link";
import { useState } from "react";
import { BANK_LOAN_CONFIG } from "@/config/bankLoanConfig";
import {
  LOAN_TYPES,
  type LoanTypeCode,
} from "@/constants/loanTypes";

type Language = "en" | "mr";

type Props = {
  bank: string;
  initialLanguage: Language;
};

const BANK_BRANDING: Record<
  string,
  { primary: string; accent: string; soft: string }
> = {
  hdfc: {
    primary: "#004C8F",
    accent: "#E31837",
    soft: "#EAF3FB",
  },
  icici: {
    primary: "#F58220",
    accent: "#A91D3A",
    soft: "#FFF3E8",
  },
  sbi: {
    primary: "#1E3A8A",
    accent: "#60A5FA",
    soft: "#EEF3FF",
  },
  palus: {
    primary: "#176B55",
    accent: "#D6A84F",
    soft: "#EFF8F3",
  },
};

const PAGE_TEXT = {
  en: {
    portal: "SECURE LOAN PORTAL",
    secure: "Secure & Protected",
    badge: "Simple • Secure • Fast",
    heading1: "Find the right loan",
    heading2: "for your next step.",
    description:
      "Choose a loan that fits your needs and start your application with",
    start: "Start Application",
    quick: "QUICK & FLEXIBLE",
    growth: "GROW YOUR BUSINESS",
    funding: "FAST FUNDING",
    footer1: "Secure application",
    footer2: "Simple process",
    footer3: "Bank-specific journey",
    noLoans: "No loan products are currently available.",
  },
  mr: {
    portal: "सुरक्षित कर्ज पोर्टल",
    secure: "सुरक्षित आणि संरक्षित",
    badge: "सोपी • सुरक्षित • जलद",
    heading1: "योग्य कर्ज निवडा",
    heading2: "तुमच्या पुढील टप्प्यासाठी.",
    description:
      "तुमच्या गरजेनुसार कर्ज निवडा आणि अर्ज सुरू करा",
    start: "अर्ज सुरू करा",
    quick: "जलद आणि लवचिक",
    growth: "व्यवसायाची वाढ",
    funding: "जलद निधी",
    footer1: "सुरक्षित अर्ज",
    footer2: "सोपी प्रक्रिया",
    footer3: "बँकेनुसार प्रक्रिया",
    noLoans: "सध्या कोणतेही कर्ज उपलब्ध नाही.",
  },
};

const LOAN_DESCRIPTIONS: Partial<
  Record<LoanTypeCode, { en: string; mr: string }>
> = {
  PERSONAL: {
    en: "Flexible funds for your personal needs, lifestyle, travel, education and more.",
    mr: "वैयक्तिक गरजा, जीवनशैली, प्रवास, शिक्षण आणि इतर गरजांसाठी लवचिक निधी.",
  },
  BUSINESS: {
    en: "Power your business growth with funding for expansion, working capital and opportunities.",
    mr: "व्यवसाय विस्तार, खेळते भांडवल आणि नवीन संधींसाठी आर्थिक सहाय्य.",
  },
  GOLD: {
    en: "Unlock the value of your gold with a simple and convenient loan application.",
    mr: "सोप्या आणि सुविधाजनक कर्ज प्रक्रियेद्वारे तुमच्या सोन्याचे मूल्य मिळवा.",
  },
  HOME: {
    en: "Make your dream home a reality with suitable home financing.",
    mr: "योग्य गृहकर्जाच्या मदतीने स्वतःच्या घराचे स्वप्न पूर्ण करा.",
  },
  VEHICLE: {
    en: "Get financing for your personal or commercial vehicle.",
    mr: "वैयक्तिक किंवा व्यावसायिक वाहनासाठी आर्थिक सहाय्य मिळवा.",
  },
};

const LOAN_ICONS: Partial<Record<LoanTypeCode, string>> = {
  PERSONAL: "₹",
  HOME: "⌂",
  BUSINESS: "◆",
  GOLD: "✦",
  VEHICLE: "↗",
  CASH_CREDIT: "₹",
  HYPOTHECATION: "▣",
  NAZAR_GAHAN: "⌂",
  INDUSTRIAL_NAZAR_GAHAN: "⌂",
  VEHICLE_TRANSFER: "↗",
  BUSINESS_VEHICLE: "◆",
  AGRICULTURE: "❋",
  AGRICULTURE_LOAN: "❋",
  STAFF_LOAN: "♙",
  WAGE_LOAN: "₹",
  MORTGAGE_LOAN: "⌂",
};

export default function BankLoanSelection({
  bank,
  initialLanguage,
}: Props) {
  const [language, setLanguage] =
    useState<Language>(initialLanguage);

  const config =
    BANK_LOAN_CONFIG[bank as keyof typeof BANK_LOAN_CONFIG];

  if (!config) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4">
        <p className="text-center text-gray-600">
          Bank configuration not found.
        </p>
      </main>
    );
  }

  const theme = BANK_BRANDING[bank] ?? BANK_BRANDING.hdfc;
  const content = PAGE_TEXT[language];
  const bankName = config.bankName;

  const loans = config.supportedLoanTypes
    .map((code) =>
      LOAN_TYPES.find((loan) => loan.code === code)
    )
    .filter(
      (loan): loan is NonNullable<typeof loan> => Boolean(loan)
    );

  const getDescription = (code: LoanTypeCode) => {
    const description = LOAN_DESCRIPTIONS[code];

    if (description) {
      return description[language];
    }

    return language === "mr"
      ? "या कर्ज प्रकारासाठी अर्ज करण्यासाठी पुढे जा."
      : "Continue to apply for this loan type.";
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f7f9fc]">
      {/* Single bank header */}
      <header
        className="w-full text-white shadow-sm"
        style={{ backgroundColor: theme.primary }}
      >
        <div className="mx-auto flex min-h-[64px] w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-xl">
              ₹
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold sm:text-base">
                {bankName}
              </p>
              <p className="text-[9px] tracking-[0.18em] opacity-80 sm:text-[10px]">
                {content.portal}
              </p>
            </div>
          </div>

          <span className="hidden text-xs sm:block">
            {content.secure}
          </span>
        </div>
      </header>

      {/* Loan selection */}
      <section className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-8 lg:px-8 lg:py-10">
        <div
          className="mx-auto w-full max-w-5xl overflow-hidden border border-gray-100 bg-white shadow-xl"
          style={{
            borderRadius: "clamp(14px, 2vw, 26px)",
          }}
        >
          <div
            className="px-3 py-6 sm:px-6 sm:py-9 md:px-10 md:py-12"
            style={{
              backgroundColor: theme.soft,
              backgroundImage:
                "linear-gradient(rgba(100,116,139,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.06) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          >
            {/* Language selector */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: theme.primary }}
                >
                  ₹
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {bankName}
                  </p>
                  <p className="text-[9px] tracking-wider text-slate-500">
                    {content.portal}
                  </p>
                </div>
              </div>

              <div className="flex items-center rounded-full border border-gray-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  aria-pressed={language === "en"}
                  className={`rounded-full px-3 py-2 text-xs transition sm:px-4 ${
                    language === "en"
                      ? "font-semibold text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                  style={
                    language === "en"
                      ? { backgroundColor: theme.primary }
                      : undefined
                  }
                >
                  English
                </button>

                <button
                  type="button"
                  onClick={() => setLanguage("mr")}
                  aria-pressed={language === "mr"}
                  className={`rounded-full px-3 py-2 text-xs transition sm:px-4 ${
                    language === "mr"
                      ? "font-semibold text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                  style={
                    language === "mr"
                      ? { backgroundColor: theme.primary }
                      : undefined
                  }
                >
                  मराठी
                </button>
              </div>
            </div>

            {/* Hero */}
            <div className="mx-auto max-w-4xl text-center">
              <span className="inline-flex items-center rounded-full border border-blue-100 bg-white px-4 py-2 text-[10px] font-medium text-gray-700 shadow-sm sm:text-xs">
                <span
                  className="mr-2"
                  style={{ color: theme.primary }}
                >
                  ●
                </span>
                {content.badge}
              </span>

              <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:mt-6 sm:text-4xl md:text-5xl">
                {content.heading1}
                <br />
                <span style={{ color: theme.primary }}>
                  {content.heading2}
                </span>
              </h1>

              <p className="mx-auto mt-3 max-w-xl px-2 text-xs leading-6 text-slate-600 sm:mt-4 sm:text-sm">
                {content.description} {bankName}.
              </p>
            </div>

            {/* Loan cards */}
            {loans.length > 0 ? (
              <div className="mx-auto mt-7 grid w-full max-w-4xl grid-cols-1 gap-4 sm:mt-9 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {loans.map((loan, index) => (
                  <article
                    key={loan.code}
                    className="group relative flex min-h-[260px] w-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:min-h-[280px] sm:rounded-[22px] sm:p-6"
                  >
                    <div
                      className="absolute left-0 top-0 h-1 w-full"
                      style={{
                        backgroundColor:
                          index % 3 === 0
                            ? theme.primary
                            : index % 3 === 1
                            ? theme.accent
                            : "#E8B323",
                      }}
                    />

                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold sm:h-14 sm:w-14"
                        style={{
                          backgroundColor: theme.soft,
                          color: theme.primary,
                        }}
                      >
                        {LOAN_ICONS[loan.code] ?? "₹"}
                      </div>

                      <span className="text-[9px] font-bold tracking-wide text-slate-500">
                        {index === 0
                          ? content.quick
                          : index === 1
                          ? content.growth
                          : content.funding}
                      </span>
                    </div>

                    <h2 className="mt-5 text-lg font-bold text-slate-900 sm:mt-6 sm:text-xl">
                      {loan.label[language]}
                    </h2>

                    <p className="mt-3 flex-1 text-xs leading-6 text-slate-500 sm:text-sm">
                      {getDescription(loan.code)}
                    </p>

                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <Link
                        href={`/${bank}/loan/${loan.code.toLowerCase()}?lang=${language}`}
                        className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 transition sm:text-sm"
                      >
                        <span>{content.start}</span>

                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg text-white transition group-hover:scale-110"
                          style={{
                            backgroundColor: theme.primary,
                          }}
                        >
                          →
                        </span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-10 text-center text-sm text-slate-600">
                {content.noLoans}
              </p>
            )}

            {/* Footer */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 px-2 text-center text-[11px] text-slate-500 sm:mt-9 sm:gap-x-6 sm:text-xs">
              {[
                content.footer1,
                content.footer2,
                content.footer3,
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2"
                >
                  <span className="text-emerald-500">✓</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
