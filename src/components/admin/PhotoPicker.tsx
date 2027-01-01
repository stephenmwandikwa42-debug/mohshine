import { ImageUp, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { errorText, uploadPhoto } from "./data";

export function PhotoPicker({
  src,
  folder,
  onUploaded,
}: {
  src: string;
  folder: "pages" | "products" | "jobs";
  onUploaded: (url: string) => void | Promise<void>;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function choose(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      await onUploaded(await uploadPhoto(file, folder));
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      {src ? (
        <img
          src={src}
          alt=""
          className="max-h-56 w-full rounded-md border border-border bg-secondary object-contain"
        />
      ) : null}
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        aria-label="Photo file"
        onChange={(event) => void choose(event.target.files?.[0])}
      />
      <Button
        type="button"
        variant="outline"
        className="mt-3 w-full"
        disabled={busy}
        onClick={() => input.current?.click()}
      >
        {busy ? <Loader2 className="animate-spin" /> : <ImageUp />}
        {busy ? "Uploading…" : "Upload a new photo"}
      </Button>
    </div>
  );
}
