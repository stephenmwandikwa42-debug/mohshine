import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

const MAX_SIDE = 1920;
const BUCKET = "site-media";

/** Shrinks phone photos before upload, so pages stay fast. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error("That file is not a photo we can open. Use a JPG, PNG or WebP photo.");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const encode = (type: string) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));
  let blob = await encode("image/webp");
  // Some browsers cannot write WebP and return a large PNG instead.
  if (blob?.type !== "image/webp" && file.type === "image/jpeg") blob = await encode("image/jpeg");
  if (!blob) throw new Error("The photo could not be prepared. Try another one.");
  if (blob.size > 5 * 1024 * 1024) throw new Error("The photo is too large. Try a smaller one.");
  return blob;
}

/** Uploads a photo and returns its public address. */
export async function uploadPhoto(file: File, folder: "pages" | "products" | "jobs") {
  const blob = await shrink(file);
  const path = `${folder}/${crypto.randomUUID()}.${blob.type.split("/")[1]}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, blob, { contentType: blob.type, cacheControl: "31536000" });
  if (error) throw new Error(`The photo was not uploaded: ${error.message}`);
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function saveContent(kind: "text" | "image" | "settings", key: string, value: Json) {
  const { error } = await supabase
    .from("site_content")
    .upsert({ kind, key, value }, { onConflict: "kind,key" });
  if (error) throw new Error(`Not saved: ${error.message}`);
}

/** Goes back to the content the website was built with. */
export async function resetContent(kind: "text" | "image", key: string) {
  const { error } = await supabase.from("site_content").delete().eq("kind", kind).eq("key", key);
  if (error) throw new Error(`Not changed: ${error.message}`);
}

export const errorText = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong. Please try again.";
