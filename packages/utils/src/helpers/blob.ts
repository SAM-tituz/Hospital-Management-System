export const getCSVBlob = (data: Record<string, number | string>[]): Blob => {
  const headers = Object.keys(data[0] as Record<string, number | string>).join(",");
  const csvContent = [headers, ...data.map((d) => Object.values(d).join(","))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv" });
  return blob;
};

export const getPNGBlob = (dataURL: string): Blob => {
  const base64 = dataURL.replace(/^data:image\/png;base64,/, "");
  const binary = atob(base64);
  const array = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    array[i] = binary.charCodeAt(i);
  }
  return new Blob([array], { type: "image/png" });
};

export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const downloadBlobFromUrl = async (filename: string, url?: string): Promise<void> => {
  if (!url) {
    throw new Error("File not found");
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch the file");
  }

  const blob = await response.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a); // Required for Firefox
  a.click();
  document.body.removeChild(a);

  URL.revokeObjectURL(blobUrl);
};

export function createFileFromBlob(blob: Blob, fileName: string, fileExtension: string, mimetype: string): File {
  const name = `${fileName}.${fileExtension}`;
  const file = new File([blob], name, { type: mimetype });
  return file;
}
