import FileUpload from "@/components/FileUpload";
import { useLoan } from "@/context/LoanContext";

export default function Documents({ next, back }: any) {
const { data, updateData } = useLoan();
  return (
    <div className="space-y-6">

      <h2 className="text-xl font-semibold">Upload Documents</h2>

     <FileUpload
  label="Profile Photo"
  defaultValue={data.photo}
  onUpload={(url) => updateData({ photo: url })}
/>

<FileUpload
  label="ID Proof"
  defaultValue={data.idProof}
  onUpload={(url) => updateData({ idProof: url })}
/>

<FileUpload
  label="Address Proof"
  defaultValue={data.addressProof}
  onUpload={(url) => updateData({ addressProof: url })}
/>

      <div className="flex justify-between">
        <button onClick={back} className="btn-secondary">Back</button>
        <button onClick={() => next(data)} className="btn-primary">
          Continue
        </button>
      </div>
    </div>
  );
}