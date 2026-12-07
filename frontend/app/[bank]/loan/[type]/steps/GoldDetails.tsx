"use client";

import { useForm } from "react-hook-form";

import { useLoanContext } from "@/context/LoanContext";

import { LoanApplication } from "@/models/loan";

type GoldForm = {
  ornamentType: string;

  purity: number;

  weight: number;

  estimatedValue: number;

  // quantity: number;

  // remarks: string;
};

interface Props {
  next: () => void;
  back: () => void;
}

export default function GoldDetails({
  next,
  back,
}: Props) {
  const { loan, setLoan } = useLoanContext();

  const { register, handleSubmit } =
    useForm<GoldForm>({
      defaultValues: {
        ornamentType:
          loan.gold?.ornamentType ?? "",

        purity:
          loan.gold?.purity ?? 22,

        weight:
          loan.gold?.weight ?? 0,

        estimatedValue:
          loan.gold?.estimatedValue ?? 0,

        // quantity:
        //  loan.gold?.quantity ?? 1,

       // remarks:
        //  loan.gold?.remarks ?? "",
      },
    });

  const onSubmit = (form: GoldForm) => {
    setLoan((prev: LoanApplication) => ({
      ...prev,

      gold: {
        ornamentType: form.ornamentType,

        purity: Number(form.purity),

        weight: Number(form.weight),

        estimatedValue: Number(
          form.estimatedValue
        ),

        // quantity: Number(form.quantity),

        // remarks: form.remarks,

        valuationDate: new Date(),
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
        Gold Loan Details
      </h2>

      <select
        {...register("ornamentType")}
        className="input"
      >
        <option value="">
          Select Ornament Type
        </option>

        <option value="Jewellery">
          Jewellery
        </option>

        <option value="Coins">
          Coins
        </option>

        <option value="Bullion">
          Bullion
        </option>
      </select>

      {/* <input
        type="number"
        {...register("quantity", {
          valueAsNumber: true,
        })}
        placeholder="Quantity"
        className="input"
      /> */}

      <input
        type="number"
        {...register("weight", {
          valueAsNumber: true,
        })}
        placeholder="Weight (grams)"
        className="input"
      />

      <select
        {...register("purity", {
          valueAsNumber: true,
        })}
        className="input"
      >
        <option value={18}>18K</option>
        <option value={22}>22K</option>
        <option value={24}>24K</option>
      </select>

      <input
        type="number"
        {...register("estimatedValue", {
          valueAsNumber: true,
        })}
        placeholder="Estimated Value ₹"
        className="input"
      />

      {/* <textarea
        {...register("remarks")}
        placeholder="Remarks (Optional)"
        className="input"
      /> */}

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