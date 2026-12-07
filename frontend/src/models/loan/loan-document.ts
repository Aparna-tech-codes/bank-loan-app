import { DocumentType } from "./document-type.enum";

export interface LoanDocument {
  id: string;

  type: DocumentType;

  fileName: string;

  fileUrl: string;

  uploadedAt: Date;
}