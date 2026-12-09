"use client";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ImagePlus, Loader2 } from "lucide-react";
import { uploadImage } from "@/lib/api";
import SafeImg from "./SafeImg";

interface Props {
  value?: string;
  onChange: (url: string) => void;
  kind: "service" | "profile" | "signup";
  label?: string;
  allowUrl?: boolean;
}

export default function ImageUploader({
  value,
  onChange,
  kind,
  label = "Image",
  allowUrl = false,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [mode, setMode] = useState<"upload" | "url">("upload");

  const upload = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/"))
      return toast.error("Please choose an image file");
    if (file.size > 3 * 1024 * 1024)
      return toast.error("Image must be smaller than 3MB");
    setUploading(true);
    try {
      onChange(await uploadImage(file, kind));
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Image upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="label !mb-0">{label}</span>
        {allowUrl && (
          <button
            type="button"
            className="text-xs font-medium text-brand-600"
            onClick={() => setMode(mode === "upload" ? "url" : "upload")}
          >
            {mode === "upload" ? "Use image URL" : "Upload instead"}
          </button>
        )}
      </div>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50">
          {value ? (
            <SafeImg
              src={value}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus className="text-slate-400" />
          )}
        </div>
        {mode === "upload" ? (
          <div>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => upload(e.target.files?.[0])}
            />
            <button
              type="button"
              className="btn btn-outline btn-sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Uploading...
                </>
              ) : value ? (
                "Change image"
              ) : (
                "Choose image"
              )}
            </button>
            <p className="mt-1 text-xs text-slate-500">
              JPG, PNG or WEBP, max 3MB
            </p>
          </div>
        ) : (
          <input
            className="input"
            placeholder="https://example.com/photo.jpg"
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>
    </div>
  );
}
