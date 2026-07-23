export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file); // ✅ MUST be "file"

  const res = await fetch("http://localhost:3001/upload", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload failed");

  const data = await res.json();
  return data.url;
};