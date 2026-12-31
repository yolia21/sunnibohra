const COMPRESS_THRESHOLD_BYTES = 1.5 * 1024 * 1024; // 1.5 MB
const MAX_FINAL_BYTES = 3.5 * 1024 * 1024; // 3.5 MB (safe under Vercel 4.5 MB body limit)
const MAX_WIDTH_PX = 1600;
const JPEG_QUALITY = 0.8;

export interface ProcessedUpload {
  dataUrl?: string;
  file: File;
  compressed: boolean;
}

function readFileAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read file."));
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not decode image."));
    img.src = src;
  });
}

function estimateBase64Bytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(",");
  const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  return Math.ceil((base64.length * 3) / 4);
}

/**
 * Processes an uploaded image or PDF file:
 * - If image > 1.5 MB, resizes to max width 1600px and compresses to JPEG quality 0.8 via <canvas>.
 * - Rejects with a user-friendly message if the final file exceeds 3.5 MB.
 */
export async function processUploadFile(file: File): Promise<ProcessedUpload> {
  const isImage = file.type.startsWith("image/");

  if (!isImage) {
    if (file.size > MAX_FINAL_BYTES) {
      throw new Error("File is too large. Please upload a file under 3 MB.");
    }
    return { file, compressed: false };
  }

  const rawDataUrl = await readFileAsDataUrl(file);

  // If image is already <= 1.5 MB, keep original quality
  if (file.size <= COMPRESS_THRESHOLD_BYTES) {
    return { dataUrl: rawDataUrl, file, compressed: false };
  }

  // Compress large images (> 1.5 MB) via HTML <canvas>
  const img = await loadImage(rawDataUrl);
  const scale = img.width > MAX_WIDTH_PX ? MAX_WIDTH_PX / img.width : 1;
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Browser canvas unavailable for image compression.");
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  const compressedDataUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
  const finalBytes = estimateBase64Bytes(compressedDataUrl);

  if (finalBytes > MAX_FINAL_BYTES) {
    throw new Error(
      "Image is too large. Please upload a photo under 3 MB."
    );
  }

  // Convert compressed data URL to a File object for optional email attachment
  const blobRes = await fetch(compressedDataUrl);
  const blob = await blobRes.blob();
  const baseName = file.name.replace(/\.[^.]+$/, "");
  const compressedFile = new File([blob], `${baseName}.jpg`, {
    type: "image/jpeg",
  });

  return {
    dataUrl: compressedDataUrl,
    file: compressedFile,
    compressed: true,
  };
}
