"use client";

import { useLoanContext } from "@/context/LoanContext";
import { LoanDocument } from "@/models/loan";

interface Props {
  submit: () => void;
  edit: (stepName: string) => void;
}

export default function Review({
  submit,
  edit,
}: Props) {
  const { loan } = useLoanContext();

  const personal = loan.personal;
  const employment = loan.employment;
  const business = loan.business;
  const gold = loan.gold;

  /*
   * --------------------------------------------------
   * DOCUMENT HELPER
   * --------------------------------------------------
   */

  const getDocument = (
    fileName: string
  ): LoanDocument | undefined => {
    return loan.documents.find(
      (document) => document.fileName === fileName
    );
  };

  const profilePhoto = getDocument("Profile Photo");
  const idProof = getDocument("ID Proof");
  const addressProof = getDocument("Address Proof");
  const salarySlip = getDocument("Salary Slip");
  const businessProof =
    getDocument("Business Proof");

  /*
   * --------------------------------------------------
   * FULL NAME
   * --------------------------------------------------
   */

  const fullName = [
    personal?.firstName,
    personal?.middleName,
    personal?.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  /*
   * --------------------------------------------------
   * ADDRESS
   * --------------------------------------------------
   */

  const formatAddress = (
    address:
      | typeof personal.address
      | undefined
  ) => {
    if (!address) return "Not provided";

    return [
      address.line1,
      address.line2,
      address.city,
      address.district,
      address.state,
      address.country,
      address.postalCode,
    ]
      .filter(Boolean)
      .join(", ");
  };

  /*
   * --------------------------------------------------
   * DATE FORMATTER
   * --------------------------------------------------
   */

  const formatDate = (
    value: string | Date | undefined
  ) => {
    if (!value) return "Not provided";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return date.toLocaleDateString("en-IN");
  };

  return (
    <div className="space-y-6">
      {/* ==================================================
          HEADER
      ================================================== */}

      <div>
        <h2 className="text-2xl font-semibold">
          Review Application
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Please review your information before
          submitting the application.
        </p>
      </div>

      {/* ==================================================
          LOAN INFORMATION
      ================================================== */}

      <Section
        title="Loan Information"
        onEdit={() => edit("personalInfo")}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info
            label="Bank"
            value={loan.bank}
          />

          <Info
            label="Loan Type"
            value={String(loan.loanType)}
          />

          <Info
            label="Purpose"
            value={String(loan.purpose)}
          />

          <Info
            label="Requested Amount"
            value={
              loan.requestedAmount
                ? `₹${Number(
                    loan.requestedAmount
                  ).toLocaleString("en-IN")}`
                : "Not provided"
            }
          />

          <Info
            label="Tenure"
            value={
              loan.tenureMonths
                ? `${loan.tenureMonths} months`
                : "Not provided"
            }
          />

          <Info
            label="Application Status"
            value={String(loan.status)}
          />
        </div>
      </Section>

      {/* ==================================================
          PERSONAL INFORMATION
      ================================================== */}

      <Section
        title="Personal Information"
        onEdit={() => edit("personalInfo")}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info
            label="Full Name"
            value={fullName || "Not provided"}
          />

          <Info
            label="Date of Birth"
            value={formatDate(
              personal?.dateOfBirth
            )}
          />

          <Info
            label="Gender"
            value={
              personal?.gender || "Not provided"
            }
          />

          <Info
            label="Mobile"
            value={
              personal?.contact?.mobile ||
              "Not provided"
            }
          />

          <Info
            label="Email"
            value={
              personal?.contact?.email ||
              "Not provided"
            }
          />

          <Info
            label="Alternate Mobile"
            value={
              personal?.contact
                ?.alternateMobile ||
              "Not provided"
            }
          />

          <Info
            label="PAN"
            value={
              personal?.identity?.pan ||
              "Not provided"
            }
          />

          <Info
            label="Aadhaar"
            value={
              personal?.identity?.aadhaar ||
              "Not provided"
            }
          />
        </div>

        <div className="mt-4">
          <Info
            label="Address"
            value={formatAddress(
              personal?.address
            )}
          />
        </div>
      </Section>

      {/* ==================================================
          EMPLOYMENT
      ================================================== */}

      {employment && (
        <Section
          title="Employment Details"
          onEdit={() => edit("employment")}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Info
              label="Employment Type"
              value={String(
                employment.employmentType
              )}
            />

            {employment.companyName && (
              <Info
                label="Company Name"
                value={employment.companyName}
              />
            )}

            {employment.monthlyIncome !==
              undefined && (
              <Info
                label="Monthly Income"
                value={`₹${Number(
                  employment.monthlyIncome
                ).toLocaleString("en-IN")}`}
              />
            )}
          </div>
        </Section>
      )}

      {/* ==================================================
          BUSINESS
      ================================================== */}

      {business && (
        <Section
          title="Business Details"
          onEdit={() => edit("employment")}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Info
              label="Business Name"
              value={
                business.businessName ||
                "Not provided"
              }
            />

            <Info
              label="Business Type"
              value={
                business.businessType ||
                "Not provided"
              }
            />

            <Info
              label="Annual Turnover"
              value={
                business.annualTurnover !==
                undefined
                  ? `₹${Number(
                      business.annualTurnover
                    ).toLocaleString("en-IN")}`
                  : "Not provided"
              }
            />

            <Info
              label="Registration Number"
              value={
                business.registrationNumber ||
                "Not provided"
              }
            />

            <Info
              label="GST Number"
              value={
                business.gstNumber ||
                "Not provided"
              }
            />

            <Info
              label="Years in Business"
              value={
                business.yearsInBusiness !==
                undefined
                  ? String(
                      business.yearsInBusiness
                    )
                  : "Not provided"
              }
            />
          </div>
        </Section>
      )}

      {/* ==================================================
          GOLD DETAILS
      ================================================== */}

      {gold && (
        <Section
          title="Gold Loan Details"
          onEdit={() => edit("goldDetails")}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Info
              label="Ornament Type"
              value={
                gold.ornamentType ||
                "Not provided"
              }
            />

            <Info
              label="Purity"
              value={
                gold.purity !== undefined
                  ? `${gold.purity}K`
                  : "Not provided"
              }
            />

            <Info
              label="Weight"
              value={
                gold.weight !== undefined
                  ? `${gold.weight} grams`
                  : "Not provided"
              }
            />

            <Info
              label="Estimated Value"
              value={
                gold.estimatedValue !==
                undefined
                  ? `₹${Number(
                      gold.estimatedValue
                    ).toLocaleString("en-IN")}`
                  : "Not provided"
              }
            />

            {gold && (
  <Section
    title="Gold Loan Details"
    onEdit={() => edit("goldDetails")}
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Info
        label="Ornament Type"
        value={
          gold.ornamentType ||
          "Not provided"
        }
      />

      <Info
        label="Purity"
        value={
          gold.purity !== undefined
            ? `${gold.purity}K`
            : "Not provided"
        }
      />

      <Info
        label="Weight"
        value={
          gold.weight !== undefined
            ? `${gold.weight} grams`
            : "Not provided"
        }
      />

      <Info
        label="Estimated Value"
        value={
          gold.estimatedValue !==
          undefined
            ? `₹${Number(
                gold.estimatedValue
              ).toLocaleString("en-IN")}`
            : "Not provided"
        }
      />
    </div>
  </Section>
)}
          </div>
        </Section>
      )}

      {/* ==================================================
          DOCUMENTS
      ================================================== */}

      <Section
        title="Documents"
        onEdit={() => edit("documents")}
      >
        <div className="space-y-5">
          <Preview
            label="Profile Photo"
            document={profilePhoto}
          />

          <Preview
            label="ID Proof"
            document={idProof}
          />

          <Preview
            label="Address Proof"
            document={addressProof}
          />

          <Preview
            label="Salary Slip"
            document={salarySlip}
          />

          <Preview
            label="Business Proof"
            document={businessProof}
          />
        </div>
      </Section>

      {/* ==================================================
          SUBMIT
      ================================================== */}

      <div className="pt-2">
        <button
          type="button"
          onClick={submit}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Submit Application
        </button>
      </div>
    </div>
  );
}

/* ======================================================
   SECTION
====================================================== */

interface SectionProps {
  title: string;
  children: React.ReactNode;
  onEdit: () => void;
}

function Section({
  title,
  children,
  onEdit,
}: SectionProps) {
  return (
    <div className="border border-gray-200 p-5 rounded-2xl bg-white">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-lg">
          {title}
        </h3>

        <button
          type="button"
          onClick={onEdit}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          Edit
        </button>
      </div>

      <div className="mt-4 text-sm text-gray-700">
        {children}
      </div>
    </div>
  );
}

/* ======================================================
   INFO
====================================================== */

interface InfoProps {
  label: string;
  value: string;
}

function Info({
  label,
  value,
}: InfoProps) {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-1">
        {label}
      </p>

      <p className="font-medium break-words">
        {value || "Not provided"}
      </p>
    </div>
  );
}

/* ======================================================
   DOCUMENT PREVIEW
====================================================== */

interface PreviewProps {
  label: string;
  document?: LoanDocument;
}

function Preview({
  label,
  document,
}: PreviewProps) {
  if (!document?.fileUrl) {
    return (
      <div className="border border-dashed border-gray-300 rounded-xl p-4">
        <p className="font-medium">
          {label}
        </p>

        <p className="text-sm text-gray-400 mt-1">
          Not uploaded
        </p>
      </div>
    );
  }

  const url = document.fileUrl;

  const isPDF =
    url.toLowerCase().includes(".pdf");

  return (
    <div className="border border-gray-200 rounded-xl p-4">
      <p className="font-medium mb-2">
        {label}
      </p>

      {isPDF ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          View PDF
        </a>
      ) : (
        <img
          src={url}
          className="h-28 w-auto rounded-xl border object-cover"
          alt={label}
        />
      )}
    </div>
  );
}