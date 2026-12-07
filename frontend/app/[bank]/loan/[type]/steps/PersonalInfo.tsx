
"use client";

import { useForm } from "react-hook-form";

import { useLoanContext } from "@/context/LoanContext";
import { registerUser } from "@/services/userService";
import { saveUserId } from "@/services/userStorage";

type PersonalForm = {
  fullName: string;
  dob: string;
  mobile: string;
  email: string;
  currentAddress: string;
  permanentAddress: string;
};

interface Props {
  next: () => void;
}

type ApiError = {
  response?: {
    status?: number;
    data?: {
      message?: string | string[];
      fieldErrors?: Record<string, string>;
    };
  };
};

export default function PersonalInfo({ next }: Props) {
  const { loan, setLoan } = useLoanContext();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<PersonalForm>({
    defaultValues: {
      fullName: [
        loan.personal.firstName,
        loan.personal.middleName,
        loan.personal.lastName,
      ]
        .filter(Boolean)
        .join(" "),

      dob: loan.personal.dateOfBirth ?? "",
      mobile: loan.personal.contact.mobile ?? "",
      email: loan.personal.contact.email ?? "",
      currentAddress: loan.personal.address.line1 ?? "",
      permanentAddress: loan.personal.address.line2 ?? "",
    },
  });

  const onSubmit = async (form: PersonalForm) => {
    clearErrors();

    const names = form.fullName.trim().split(/\s+/).filter(Boolean);

    const firstName = names[0] ?? "";
    const lastName =
      names.length > 1 ? names[names.length - 1] : "";

    const middleName =
      names.length > 2
        ? names.slice(1, names.length - 1).join(" ")
        : "";

    const email = form.email.trim().toLowerCase();
    const mobile = form.mobile.trim();

    try {
      // Register or find the customer first.
      const user = await registerUser({
        name: form.fullName.trim(),
        email,
        mobile,
        currentAddress: form.currentAddress.trim(),
        permanentAddress: form.permanentAddress.trim(),
      });

      // Update loan information after successful registration.
      setLoan((prev) => ({
        ...prev,
        personal: {
          ...prev.personal,
          firstName,
          middleName,
          lastName,
          dateOfBirth: form.dob,
          contact: {
            ...prev.personal.contact,
            mobile,
            email,
          },
          address: {
            ...prev.personal.address,
            line1: form.currentAddress.trim(),
            line2: form.permanentAddress.trim(),
          },
        },
        updatedAt: new Date(),
      }));

      saveUserId(user.id);

      console.log("USER CREATED / FOUND 👉", user);

      next();
    } catch (error) {
      const apiError = error as ApiError;
      const response = apiError.response?.data;
      const fieldErrors = response?.fieldErrors;

      console.error("USER REGISTRATION ERROR 👉", response ?? error);

      if (fieldErrors) {
        Object.entries(fieldErrors).forEach(([field, message]) => {
          if (
            field === "email" ||
            field === "mobile" ||
            field === "fullName" ||
            field === "dob" ||
            field === "currentAddress" ||
            field === "permanentAddress"
          ) {
            setError(field, {
              type: "server",
              message,
            });
          }
        });

        return;
      }

      setError("root.server", {
        type: "server",
        message:
          typeof response?.message === "string"
            ? response.message
            : "Unable to save your information. Please try again.",
      });
    }
  };

  const inputClass = (hasError: boolean) =>
    `input w-full ${hasError ? "border-red-500 focus:border-red-500" : ""}`;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <h2 className="text-xl font-semibold">
        Personal Details
      </h2>

      {errors.root?.server && (
        <div
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {errors.root.server.message}
        </div>
      )}

      {/* FULL NAME */}
      <div>
        <input
          {...register("fullName", {
            required: "Full name is required.",
            validate: (value) =>
              value.trim().length >= 2 ||
              "Please enter a valid full name.",
          })}
          placeholder="Full Name"
          aria-invalid={!!errors.fullName}
          className={inputClass(!!errors.fullName)}
        />
        {errors.fullName && (
          <p className="mt-1 text-sm text-red-600">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* DOB */}
      <div>
        <input
          type="date"
          {...register("dob", {
            required: "Date of birth is required.",
          })}
          aria-invalid={!!errors.dob}
          className={inputClass(!!errors.dob)}
        />
        {errors.dob && (
          <p className="mt-1 text-sm text-red-600">
            {errors.dob.message}
          </p>
        )}
      </div>

      {/* MOBILE */}
      <div>
        <input
          type="tel"
          {...register("mobile", {
            required: "Mobile number is required.",
            pattern: {
              value: /^[0-9]{10}$/,
              message: "Enter a valid 10-digit mobile number.",
            },
          })}
          placeholder="Mobile Number"
          maxLength={10}
          aria-invalid={!!errors.mobile}
          className={inputClass(!!errors.mobile)}
        />
        {errors.mobile && (
          <p className="mt-1 text-sm text-red-600">
            {errors.mobile.message}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <input
          type="email"
          {...register("email", {
            required: "Email is required.",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address.",
            },
          })}
          placeholder="Email Address"
          aria-invalid={!!errors.email}
          className={inputClass(!!errors.email)}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* CURRENT ADDRESS */}
      <div>
        <textarea
          {...register("currentAddress", {
            required: "Current address is required.",
          })}
          placeholder="Current Address"
          aria-invalid={!!errors.currentAddress}
          className={inputClass(!!errors.currentAddress)}
        />
        {errors.currentAddress && (
          <p className="mt-1 text-sm text-red-600">
            {errors.currentAddress.message}
          </p>
        )}
      </div>

      {/* PERMANENT ADDRESS */}
      <div>
        <textarea
          {...register("permanentAddress", {
            required: "Permanent address is required.",
          })}
          placeholder="Permanent Address"
          aria-invalid={!!errors.permanentAddress}
          className={inputClass(!!errors.permanentAddress)}
        />
        {errors.permanentAddress && (
          <p className="mt-1 text-sm text-red-600">
            {errors.permanentAddress.message}
          </p>
        )}
      </div>

      {/* CONTINUE */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Checking..." : "Continue"}
      </button>
    </form>
  );
}
