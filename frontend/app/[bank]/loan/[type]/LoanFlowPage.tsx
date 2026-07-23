"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import { loanFlows } from "@/config/loanFlows";
import { useLoan } from "@/context/LoanContext";
import { submitLoan } from "@/services/loanService";

import Stepper from "@/components/Stepper";

import PersonalInfo from "./steps/PersonalInfo";
import Employment from "./steps/Employment";
import Documents from "./steps/Documents";
import Review from "./steps/Review";
import GoldDetails from "./steps/GoldDetails";
import BusinessInfo from "./steps/BusinessInfo";

export default function LoanFlowPage() {
  const params = useParams();

  const type = params.type as keyof typeof loanFlows;

  const { data, updateData } = useLoan();

  const steps = loanFlows[type];

  const [stepIndex, setStepIndex] = useState(0);

  const [success, setSuccess] = useState(false);

  const stepMap: any = {
    personalInfo: 0,
    employment: 1,
    documents: 2,
    review: 3,
  };

  const next = (newData?: any) => {
    if (newData) {
      updateData(newData);
    }

    setStepIndex((prev) => prev + 1);
  };

  const back = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const submit = async () => {
    try {
      const finalData = {
        ...data,
        bankCode: params.bank,
        loanType: params.type,

        income: data.income ? Number(data.income) : null,
        turnover: data.turnover ? Number(data.turnover) : null,
      };

      console.log("FINAL DATA 👉", finalData);

      await submitLoan(finalData);

      setSuccess(true);
    } catch (error) {
      console.error("SUBMIT ERROR 👉", error);
      alert("Application submission failed");
    }
  };

  const step = steps[stepIndex];

  const renderStep = () => {
    switch (step) {
      case "personalInfo":
        return <PersonalInfo next={next} />;

      case "employment":
        return <Employment next={next} back={back} />;

      case "documents":
        return <Documents next={next} back={back} />;

      case "review":
        return (
          <Review
            data={data}
            submit={submit}
            edit={(stepName: string) =>
              setStepIndex(stepMap[stepName])
            }
          />
        );

      case "goldDetails":
        return <GoldDetails next={next} back={back} />;

      case "businessInfo":
        return <BusinessInfo next={next} back={back} />;

      default:
        return null;
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto mt-20 bg-white p-10 rounded-3xl shadow-xl text-center space-y-6">
        <div className="text-6xl">✅</div>

        <h1 className="text-3xl font-bold text-green-600">
          Application Submitted Successfully
        </h1>

        <p className="text-gray-600">
          Your loan application has been submitted successfully.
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
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <Stepper steps={steps} current={stepIndex} />

      <div className="bg-white p-6 rounded-2xl shadow">
        {renderStep()}
      </div>
    </div>
  );
}