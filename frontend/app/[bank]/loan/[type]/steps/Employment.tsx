"use client";

import { useForm } from "react-hook-form";

import FileUpload from "@/components/FileUpload";
import { useLoanContext } from "@/context/LoanContext";
import {
  DocumentType
} from "@/models/loan";

import {
  EmploymentType,
  LoanApplication,
  LoanDocument,
} from "@/models/loan";

type EmploymentForm = {
  employmentType: EmploymentType;

  companyName: string;

  monthlyIncome: number;

  businessName: string;

  annualTurnover: number;

  businessType: string;
};

interface Props {
  next: () => void;
  back: () => void;
}

export default function Employment({
  next,
  back,
}: Props) {
  const { loan, setLoan } = useLoanContext();

  const { register, handleSubmit, watch } =
    useForm<EmploymentForm>({
      defaultValues: {
        employmentType:
          loan.employment?.employmentType ??
          EmploymentType.SALARIED,

        companyName:
          loan.employment?.companyName ?? "",

        monthlyIncome:
          loan.employment?.monthlyIncome ?? 0,

        businessName:
          loan.business?.businessName ?? "",

        annualTurnover:
          loan.business?.annualTurnover ?? 0,

        businessType:
          loan.business?.businessType ?? "",
      },
    });

  const employmentType = watch("employmentType");

  const onSubmit = (form: EmploymentForm) => {
    setLoan((prev: LoanApplication) => ({
      ...prev,

      employment:
        form.employmentType ===
        EmploymentType.SALARIED
          ? {
              ...prev.employment!,

              employmentType:
                EmploymentType.SALARIED,

              companyName: form.companyName,

              monthlyIncome: Number(
                form.monthlyIncome
              ),
            }
          : undefined,

      business:
        form.employmentType ===
        EmploymentType.SELF_EMPLOYED
          ? {
              ...prev.business,

              businessName: form.businessName,

              businessType:
                form.businessType,

              annualTurnover: Number(
                form.annualTurnover
              ),

              registrationNumber:
                prev.business
                  ?.registrationNumber ?? "",

              gstNumber:
                prev.business?.gstNumber ??
                "",

              yearsInBusiness:
                prev.business
                  ?.yearsInBusiness ?? 0,
            }
          : undefined,

      updatedAt: new Date(),
    }));

    next();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <h2 className="text-xl font-semibold">
        Employment Details
      </h2>

      <select
        {...register("employmentType")}
        className="input"
      >
        <option value={EmploymentType.SALARIED}>
          Employed
        </option>

        <option
          value={
            EmploymentType.SELF_EMPLOYED
          }
        >
          Self Employed
        </option>
      </select>

      {employmentType ===
        EmploymentType.SALARIED && (
        <div className="space-y-4">
          <input
            {...register("companyName")}
            placeholder="Company Name"
            className="input"
          />

          <input
            type="number"
            {...register("monthlyIncome", {
              valueAsNumber: true,
            })}
            placeholder="Monthly Income ₹"
            className="input"
          />

          <FileUpload
            label="Upload Salary Slip"
            onUpload={(url) => {
              if (!url) return;

              setLoan(
                (prev: LoanApplication) => ({
                  ...prev,

                  documents: [
                    ...prev.documents.filter(
                      (
                        d: LoanDocument
                      ) =>
                        d.type !== DocumentType.SALARY_SLIP
                    ),

                    {
                      id: crypto.randomUUID(),

                      type: DocumentType.SALARY_SLIP,

                      fileName:
                        "Salary Slip",

                      fileUrl: url,

                      uploadedAt:
                        new Date(),
                    },
                  ],
                })
              );
            }}
          />
        </div>
      )}

      {employmentType ===
        EmploymentType.SELF_EMPLOYED && (
        <div className="space-y-4">
          <input
            {...register("businessName")}
            placeholder="Business Name"
            className="input"
          />

          <input
            type="number"
            {...register(
              "annualTurnover",
              {
                valueAsNumber: true,
              }
            )}
            placeholder="Annual Turnover ₹"
            className="input"
          />

          <select
            {...register("businessType")}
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

          <FileUpload
            label="Upload ITR / Business Proof"
            onUpload={(url) => {
              if (!url) return;

              setLoan(
                (prev: LoanApplication) => ({
                  ...prev,

                  documents: [
                    ...prev.documents.filter(
                      (
                        d: LoanDocument
                      ) =>
                       d.type !== DocumentType.BUSINESS_PROOF
                    ),

                    {
                      id: crypto.randomUUID(),

                      type:
                       DocumentType.BUSINESS_PROOF,

                      fileName:
                        "Business Proof",

                      fileUrl: url,

                      uploadedAt:
                        new Date(),
                    },
                  ],
                })
              );
            }}
          />
        </div>
      )}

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