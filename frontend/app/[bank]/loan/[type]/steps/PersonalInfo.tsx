"use client";

import { useForm } from "react-hook-form";
import { useLoan } from "@/context/LoanContext";

export default function PersonalInfo({ next }: any) {
  const { data, updateData } = useLoan();

  const { register, handleSubmit } = useForm({
    defaultValues: data,
  });

  const onSubmit = (formData: any) => {
    updateData(formData);
    next(); // ✅ VERY IMPORTANT
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      <h2 className="text-xl font-semibold">Personal Details</h2>

      <input {...register("fullName")} placeholder="Full Name" className="input" />
      <input type="date" {...register("dob")} className="input" />
      <input {...register("mobile")} placeholder="Mobile" className="input" />
      <input {...register("email")} placeholder="Email" className="input" />

      <textarea {...register("currentAddress")} placeholder="Current Address" className="input" />
      <textarea {...register("permanentAddress")} placeholder="Permanent Address" className="input" />

      <button className="btn-primary">Continue</button>
    </form>
  );
}