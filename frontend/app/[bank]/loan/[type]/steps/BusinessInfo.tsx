"use client";

import { useForm } from "react-hook-form";

import { useLoanContext } from "@/context/LoanContext";
import { LoanApplication } from "@/models/loan";

type BusinessForm = {
  businessName: string;
  businessType: string;
  annualTurnover: number;
  gstNumber: string;
  registrationNumber: string;
  yearsInBusiness: number;
};

interface Props {
  next: () => void;
  back: () => void;
}

export default function BusinessInfo({
  next,
  back,
}: Props) {
  const { loan, setLoan } = useLoanContext();

  const { register, handleSubmit } =
    useForm<BusinessForm>({
      defaultValues: {
        businessName:
          loan.business?.businessName ?? "",

        businessType:
          loan.business?.businessType ?? "",

        annualTurnover:
          loan.business?.annualTurnover ?? 0,

        gstNumber:
          loan.business?.gstNumber ?? "",

        registrationNumber:
          loan.business?.registrationNumber ??
          "",

        yearsInBusiness:
          loan.business?.yearsInBusiness ?? 0,
      },
    });

  const onSubmit = (form: BusinessForm) => {
    setLoan((prev: LoanApplication) => ({
      ...prev,

      business: {
        businessName: form.businessName,

        businessType: form.businessType,

        annualTurnover: Number(
          form.annualTurnover
        ),

        gstNumber: form.gstNumber,

        registrationNumber:
          form.registrationNumber,

        yearsInBusiness: Number(
          form.yearsInBusiness
        ),
      },

      updatedAt: new Date(),
    }));

    next();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <h2 className="text-xl font-semibold">
        Business Details
      </h2>

      <input
        {...register("businessName", {
          required: true,
        })}
        placeholder="Business Name"
        className="input"
      />

      <select
        {...register("businessType", {
          required: true,
        })}
        className="input"
      >
        <option value="">
          Select Business Type
        </option>

        <option value="Proprietorship">
          Proprietorship
        </option>

        <option value="Partnership">
          Partnership
        </option>

        <option value="Private Limited">
          Private Limited
        </option>

        <option value="LLP">
          LLP
        </option>
      </select>

      <input
        type="number"
        {...register("annualTurnover", {
          valueAsNumber: true,
        })}
        placeholder="Annual Turnover ₹"
        className="input"
      />

      <input
        {...register("gstNumber")}
        placeholder="GST Number"
        className="input"
      />

      <input
        {...register("registrationNumber")}
        placeholder="Business Registration Number"
        className="input"
      />

      <input
        type="number"
        {...register("yearsInBusiness", {
          valueAsNumber: true,
        })}
        placeholder="Years In Business"
        className="input"
      />

      <div className="flex gap-3">
        <button
          type="button"
          onClick={back}
          className="btn-secondary"
        >
          Back
        </button>

        <button
          type="submit"
          className="btn-primary"
        >
          Continue
        </button>
      </div>
    </form>
  );
}