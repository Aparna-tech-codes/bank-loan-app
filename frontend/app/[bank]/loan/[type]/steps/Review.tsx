import { useLoan } from "@/context/LoanContext";

export default function Review({ data, submit, edit }: any) {
  console.log("Review data:", data);
  return (
    <div className="space-y-6">

      <h2 className="text-xl font-semibold">Review Application</h2>

      {/* PERSONAL */}
      <Section title="Personal Info" onEdit={() => edit("personalInfo")}>
        <p>Name: {data.name}</p>
        <p>DOB: {data.dob}</p>
        <p>Email: {data.email}</p>
        <p>Mobile: {data.mobile}</p>
        <p>Permanent Address: {data.permanentAddress}</p>
        <p>Current Address: {data.currentAddress}</p>
      </Section>

      {/* EMPLOYMENT */}
      <Section title="Employment" onEdit={() => edit("employment")}>
        <p>Type: {data.employmentType}</p>
        {data.company && <p>Company: {data.companyName}</p>}
        {data.income && <p>Income: ₹{data.income}</p>}
        {data.businessName && <p>Business: {data.businessName}</p>}
        {data.turnover && <p>Turnover: ₹{data.turnover}</p>}

        {data.incomeProof && (
          <img src={data.incomeProof} className="h-24 rounded mt-2" />
        )}
      </Section>

      {/* DOCUMENTS */}
      <Section title="Documents" onEdit={() => edit("documents")}>
        <Preview label="Photo" url={data.photo} />
        <Preview label="ID Proof" url={data.idProof} />
        <Preview label="Address Proof" url={data.addressProof} />
      </Section>

      <button
        onClick={submit}
        className="w-full bg-green-600 text-white py-3 rounded-xl"
      >
        Submit Application
      </button>
    </div>
  );
}

function Section({ title, children, onEdit }: any) {
  return (
    <div className="border p-4 rounded-xl">
      <div className="flex justify-between">
        <h3 className="font-semibold">{title}</h3>
        <button onClick={onEdit} className="text-blue-600 text-sm">
          Edit
        </button>
      </div>
      <div className="mt-2 text-sm">{children}</div>
    </div>
  );
}

function Preview({ label, url }: any) {
  if (!url) return null;

  const isPDF = url.toLowerCase().includes(".pdf");

  return (
    <div className="space-y-2">
      <p className="font-medium">{label}</p>

      {isPDF ? (
        <a
          href={url}
          target="_blank"
          className="text-blue-600 underline"
        >
          View PDF
        </a>
      ) : (
        <img
          src={url}
          className="h-24 rounded-xl border"
          alt={label}
        />
      )}
    </div>
  );
}