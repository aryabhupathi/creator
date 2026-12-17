"use client";
import React, { useCallback, useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import { ImageIcon, WarningCircleIcon } from "@phosphor-icons/react";
interface PhotoCropModalProps {
  imageSrc: string;
  onCancel: () => void;
  onSave: (croppedDataUrl: string) => void;
  simulateFail?: boolean;
}
async function getCroppedImg(
  imageSrc: string,
  pixelCrop: Area,
): Promise<string> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = imageSrc;
  });
  const canvas = document.createElement("canvas");
  const size = 300;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return imageSrc;
  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    size,
    size,
  );
  return canvas.toDataURL("image/jpeg", 0.92);
}
export function PhotoCropModal({
  imageSrc,
  onCancel,
  onSave,
  simulateFail = false,
}: PhotoCropModalProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1.15);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(
    simulateFail ? "Check your connection and try again." : null,
  );
  const [saving, setSaving] = useState(false);
  const onCropComplete = useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);
  const handleSave = async () => {
    if (uploadError) {
      setUploadError(null);
      return;
    }
    if (simulateFail) {
      setUploadError("Check your connection and try again.");
      return;
    }
    setSaving(true);
    setUploadError(null);
    try {
      const result = croppedAreaPixels
        ? await getCroppedImg(imageSrc, croppedAreaPixels)
        : imageSrc;
      onSave(result);
    } catch {
      setUploadError("Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${
        uploadError ? "bg-white/20" : "bg-black/45"
      }`}
    >
      <div className="w-full max-w-110 rounded-[20px] bg-white p-8 shadow-2xl">
        <h2 className="text-center text-[22px] leading-6.75 font-bold text-[#353241]">
          {uploadError ? "Upload failed" : "Crop your photo"}
        </h2>
        <p className="mt-1.5 text-center text-[13px] leading-4.5 text-[#5f5f69]">
          {uploadError
            ? "Check your connection and try again."
            : "For best results, use a PNG or JPG image at least 300 × 300px."}
        </p>
        \
        {uploadError ? (
          <div className="mt-5 flex h-94 w-full flex-col items-center justify-center gap-3 rounded-xl bg-[#f1f0ec]">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#353241]">
              <WarningCircleIcon size={28} weight="fill" />
            </div>
            <span className="text-[14px] font-medium text-[#353241]">
              Upload failed
            </span>
          </div>
        ) : (
          <>
            <div className="relative mt-5 h-80 w-full overflow-hidden rounded-xl bg-[#18171d] sm:h-94">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <ImageIcon size={16} className="shrink-0 text-[#5f5f69]" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                aria-label="Zoom"
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-[#e2e0e6] accent-[#18171d]"
              />
              <ImageIcon size={20} className="shrink-0 text-[#353241]" />
            </div>
          </>
        )}
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex h-12 flex-1 items-center justify-center rounded-xl bg-white text-[14px] font-medium text-[#5f5f69] transition hover:bg-[#fafaf8]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex h-12 flex-[1.3] items-center justify-center rounded-xl bg-[#18171d] text-[14px] font-semibold text-white transition hover:bg-[#2d2c34] disabled:opacity-60"
          >
            {saving ? "Saving..." : uploadError ? "Try Again" : "Save Photo"}
          </button>
        </div>
      </div>
    </div>
  );
}
