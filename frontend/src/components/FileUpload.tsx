"use client";

import { useEffect, useState } from "react";
import { uploadFile } from "@/services/upload.service";

export default function FileUpload({
  label,
  defaultValue,
  onUpload,
}: {
  label: string;
  defaultValue?: string;
  onUpload: (url: string | null) => void;
}) {
  const [preview, setPreview] = useState<string | null>(defaultValue || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPreview(defaultValue || null);
  }, [defaultValue]);

  const handleFile = async (file: File) => {
    setLoading(true);
    const url = await uploadFile(file);
    setPreview(url);
    onUpload(url);
    setLoading(false);
  };

  const removeFile = () => {
    setPreview(null);
    onUpload(null);
  };

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>

      <div className="border-2 border-dashed rounded-xl p-4 text-center relative">

        {!preview ? (
          <input
            type="file"
            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          />
        ) : (
          <div className="relative">
            <img
              src={preview}
              className="w-full h-32 object-cover rounded-lg"
            />

            <button
              type="button"
              onClick={removeFile}
              className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 text-xs rounded"
            >
              Remove
            </button>
          </div>
        )}

        {loading && <p className="text-xs">Uploading...</p>}
      </div>
    </div>
  );
}