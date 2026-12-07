"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import { loanFlows } from "@/config/loanFlows";
import { useLoanContext } from "@/context/LoanContext";
import { submitLoan } from "@/services/loanService";
import { getUserId } from "@/services/userStorage";

import { LoanApplication } from "@/models/loan";

import Stepper from "@/components/Stepper";

import PersonalInfo from "./steps/PersonalInfo";
import Employment from "./steps/Employment";
import Documents from "./steps/Documents";
import Review from "./steps/Review";
import GoldDetails from "./steps/GoldDetails";
import BusinessInfo from "./steps/BusinessInfo";

export default function LoanFlowPage() {
  const params = useParams();

  const type =
    typeof params.type === "string"
      ? params.type
      : "";

  const bank =
    typeof params.bank === "string"
      ? params.bank
      : "";

  const flowKey =
    type as keyof typeof loanFlows;

  const steps = loanFlows[flowKey];

  const { loan, setLoan } =
    useLoanContext();

  const [stepIndex, setStepIndex] =
    useState(0);

  const [success, setSuccess] =
    useState(false);

  if (!steps) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <h1 className="text-2xl font-bold text-red-600">
            Invalid Loan Type
          </h1>

          <p className="text-gray-600 mt-2">
            The requested loan type is not available.
          </p>
        </div>
      </div>
    );
  }

  const stepMap: Record<string, number> = {};

  steps.forEach((step, index) => {
    stepMap[step] = index;
  });

  const next = (
    newData?: Partial<LoanApplication>
  ) => {
    if (newData) {
      setLoan((prev) => ({
        ...prev,
        ...newData,
        updatedAt: new Date(),
      }));
    }

    setStepIndex((prev) =>
      Math.min(
        prev + 1,
        steps.length - 1
      )
    );
  };

  const back = () => {
    setStepIndex((prev) =>
      Math.max(prev - 1, 0)
    );
  };

  // =====================================================
  // SUBMIT LOAN
  // =====================================================

  const submit = async () => {
    try {
      console.log(
        "🚀 STARTING LOAN SUBMISSION"
      );

      // -----------------------------------------------
      // GET USER ID FROM CENTRAL STORAGE
      // -----------------------------------------------

      const userId = getUserId();

      console.log(
        "👤 USER ID FOR LOAN 👉",
        userId
      );

      if (!userId) {
        alert(
          "User ID is missing. Please complete registration again."
        );

        return;
      }

      // -----------------------------------------------
      // BUILD BACKEND PAYLOAD
      // -----------------------------------------------

      const finalData = {
        // USER
        userId,

        // BANK / LOAN
        bankCode: bank,
        loanType: type,

        // PERSONAL
        fullName: [
          loan.personal?.firstName,
          loan.personal?.middleName,
          loan.personal?.lastName,
        ]
          .filter(Boolean)
          .join(" "),

        email:
          loan.personal?.contact?.email ?? "",

        mobile:
          loan.personal?.contact?.mobile ?? "",

        dob:
          loan.personal?.dateOfBirth ?? "",

        currentAddress: [
          loan.personal?.address?.line1,
          loan.personal?.address?.line2,
          loan.personal?.address?.city,
          loan.personal?.address?.district,
          loan.personal?.address?.state,
          loan.personal?.address?.country,
          loan.personal?.address?.postalCode,
        ]
          .filter(Boolean)
          .join(", "),

        permanentAddress: [
          loan.personal?.address?.line1,
          loan.personal?.address?.line2,
          loan.personal?.address?.city,
          loan.personal?.address?.district,
          loan.personal?.address?.state,
          loan.personal?.address?.country,
          loan.personal?.address?.postalCode,
        ]
          .filter(Boolean)
          .join(", "),

        // EMPLOYMENT
        employmentType:
          loan.employment?.employmentType ?? "",

        companyName:
          loan.employment?.companyName ??
          undefined,

        businessName:
          loan.business?.businessName ??
          undefined,

        income:
          loan.employment?.monthlyIncome != null
            ? String(
                loan.employment.monthlyIncome
              )
            : undefined,

        turnover:
          loan.business?.annualTurnover != null
            ? String(
                loan.business.annualTurnover
              )
            : undefined,

        // GOLD
        goldWeight:
          loan.gold?.weight != null
            ? String(loan.gold.weight)
            : undefined,

        goldType:
          loan.gold?.ornamentType ??
          undefined,

        // DOCUMENTS
        photo:
          loan.documents?.find(
            (doc) =>
              doc.type === "PROFILE_PHOTO"
          )?.fileUrl,

        idProof:
          loan.documents?.find(
            (doc) =>
              doc.type === "ID_PROOF"
          )?.fileUrl,

        addressProof:
          loan.documents?.find(
            (doc) =>
              doc.type === "ADDRESS_PROOF"
          )?.fileUrl,

        incomeProof:
          loan.documents?.find(
            (doc) =>
              doc.type === "SALARY_SLIP"
          )?.fileUrl,
      };

      // -----------------------------------------------
      // DEBUG
      // -----------------------------------------------

      console.log(
        "📦 FINAL BACKEND PAYLOAD 👉",
        JSON.stringify(
          finalData,
          null,
          2
        )
      );

      // -----------------------------------------------
      // SUBMIT
      // -----------------------------------------------

      const response =
        await submitLoan(finalData);

      console.log(
        "✅ APPLICATION CREATED 👉",
        response
      );

      setSuccess(true);

    } catch (error: any) {

      console.error(
        "❌ SUBMIT ERROR 👉",
        error
      );

      console.error(
        "❌ BACKEND ERROR 👉",
        error?.response?.data
      );

      alert(
        error?.response?.data?.message ||
        "Application submission failed"
      );
    }
  };

  // =====================================================
  // CURRENT STEP
  // =====================================================

  const step = steps[stepIndex];

  const renderStep = () => {
    switch (step) {

      case "personalInfo":
        return (
          <PersonalInfo
            next={next}
          />
        );

      case "employment":
        return (
          <Employment
            next={next}
            back={back}
          />
        );

      case "documents":
        return (
          <Documents
            next={next}
            back={back}
          />
        );

      case "review":
        return (
          <Review
            submit={submit}
            edit={(stepName: string) => {
              const targetIndex =
                stepMap[stepName];

              if (
                targetIndex !== undefined
              ) {
                setStepIndex(
                  targetIndex
                );
              }
            }}
          />
        );

      case "goldDetails":
        return (
          <GoldDetails
            next={next}
            back={back}
          />
        );

      case "businessInfo":
        return (
          <BusinessInfo
            next={next}
            back={back}
          />
        );

      default:
        return null;
    }
  };

  // =====================================================
  // SUCCESS
  // =====================================================

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">

        <div className="w-full max-w-2xl rounded-3xl bg-white p-10 text-center shadow-xl space-y-6">

          <div className="text-6xl">
            ✅
          </div>

          <h1 className="text-3xl font-bold text-green-600">
            Application Submitted Successfully
          </h1>

          <p className="text-gray-600">
            Your loan application has been
            submitted successfully.
          </p>

          <div className="bg-gray-100 rounded-xl p-4">
            <p className="text-sm text-gray-500">
              Status
            </p>

            <p className="text-lg font-semibold text-yellow-600">
              Pending Verification
            </p>
          </div>

        </div>

      </div>
    );
  }

  // =====================================================
  // MAIN
  // =====================================================

  return (
    <div className="min-h-screen w-full bg-slate-50 p-4 sm:p-6">

      <div className="mx-auto w-full max-w-5xl space-y-6">

        <Stepper
          steps={steps}
          current={stepIndex}
        />

        <div className="w-full rounded-2xl bg-white p-4 shadow sm:p-6">

          {renderStep()}

        </div>

      </div>

    </div>
  );
}