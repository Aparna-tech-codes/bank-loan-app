"use client";

import FileUpload from "@/components/FileUpload";

import { useLoanContext } from "@/context/LoanContext";

import {
  LoanApplication,
  LoanDocument,
  DocumentType,
} from "@/models/loan";

interface Props {
  next: () => void;
  back: () => void;
}

export default function Documents({
  next,
  back,
}: Props) {
  const { loan, setLoan } = useLoanContext();

  const getDocument = (
    type: DocumentType
  ): LoanDocument | undefined => {
    return loan.documents.find(
      (doc) => doc.type === type
    );
  };

  const saveDocument = (
    type: DocumentType,
    fileName: string,
    url: string | null
  ) => {
    if (!url) return;

    setLoan((prev: LoanApplication) => ({
      ...prev,

      documents: [
        ...prev.documents.filter(
          (doc: LoanDocument) => doc.type !== type
        ),

        {
          id: crypto.randomUUID(),

          type,

          fileName,

          fileUrl: url,

          uploadedAt: new Date(),
        },
      ],

      updatedAt: new Date(),
    }));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">
        Upload Documents
      </h2>

      <FileUpload
        label="Profile Photo"
        defaultValue={
          getDocument(
            DocumentType.PROFILE_PHOTO
          )?.fileUrl
        }
        onUpload={(url) =>
          saveDocument(
            DocumentType.PROFILE_PHOTO,
            "Profile Photo",
            url
          )
        }
      />

      <FileUpload
        label="ID Proof"
        defaultValue={
          getDocument(
            DocumentType.ID_PROOF
          )?.fileUrl
        }
        onUpload={(url) =>
          saveDocument(
            DocumentType.ID_PROOF,
            "ID Proof",
            url
          )
        }
      />

      <FileUpload
        label="Address Proof"
        defaultValue={
          getDocument(
            DocumentType.ADDRESS_PROOF
          )?.fileUrl
        }
        onUpload={(url) =>
          saveDocument(
            DocumentType.ADDRESS_PROOF,
            "Address Proof",
            url
          )
        }
      />

      <div className="flex justify-between">
        <button
          type="button"
          onClick={back}
          className="btn-secondary"
        >
          Back
        </button>

        <button
          type="button"
          onClick={next}
          className="btn-primary"
        >
          Continue
        </button>
      </div>
    </div>
  );
}