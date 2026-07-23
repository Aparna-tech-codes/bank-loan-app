"use client";

import { useForm } from "react-hook-form";
import FileUpload from "@/components/FileUpload";
import { useLoan } from "@/context/LoanContext";

type FormData = {
  employmentType: "employed" | "self-employed";
  companyName?: string;
  income?: string;
  businessName?: string;
  turnover?: string;
  businessType?: string;
  incomeProof?: string;
};

export default function Employment({ next, back }: any) {
  const { data, updateData } = useLoan();

  const { register, handleSubmit, watch } = useForm<FormData>({
    defaultValues: data,
  });

  const employmentType = watch("employmentType");

  const onSubmit = (formData: FormData) => {
    updateData(formData); // save step data
    next(formData);       // move to next step
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      {/* TITLE */}
      <h2 className="text-xl font-semibold">Employment Details</h2>

      {/* EMPLOYMENT TYPE */}
      <select
        {...register("employmentType", { required: true })}
        className="input"
      >
        <option value="">Select Employment Type</option>
        <option value="employed">Employed</option>
        <option value="self-employed">Self Employed</option>
      </select>

      {/* ================= EMPLOYED ================= */}
      {employmentType === "employed" && (
        <div className="space-y-4">

          <input
            {...register("companyName", { required: true })}
            placeholder="Company Name"
            className="input"
          />

          <input
            {...register("income", { required: true })}
            placeholder="Monthly Income ₹"
            className="input"
          />

          <FileUpload
            label="Upload Salary Slip"
            defaultValue={data?.incomeProof}
            onUpload={(url: string | null) => {
              updateData({ incomeProof: url || "" });
            }}
          />

        </div>
      )}

      {/* ================= SELF EMPLOYED ================= */}
      {employmentType === "self-employed" && (
        <div className="space-y-4">

          <input
            {...register("businessName", { required: true })}
            placeholder="Business Name"
            className="input"
          />

          <input
            {...register("turnover", { required: true })}
            placeholder="Annual Turnover ₹"
            className="input"
          />

          <select
            {...register("businessType")}
            className="input"
          >
            <option value="">Business Type (Optional)</option>
            <option value="proprietorship">Proprietorship</option>
            <option value="partnership">Partnership</option>
            <option value="pvt-ltd">Private Ltd</option>
          </select>

          <FileUpload
            label="Upload ITR / Business Proof"
            defaultValue={data?.incomeProof}
            onUpload={(url: string | null) => {
              updateData({ incomeProof: url || "" });
            }}
          />

        </div>
      )}

      {/* BUTTONS */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={back}
          className="btn-secondary"
        >
          Back
        </button>

        <button type="submit" className="btn-primary">
          Continue
        </button>
      </div>

    </form>
  );
}