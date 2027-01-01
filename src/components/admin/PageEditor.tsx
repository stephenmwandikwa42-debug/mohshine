import { ExternalLink, Monitor, MousePointerClick, RotateCcw, Smartphone } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { articles } from "@/lib/articles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EDITOR_FRAME } from "@/lib/content";
import type { FromPage, ToPage } from "@/lib/editor-messages";
import { serviceCatalogue } from "@/lib/service-catalogue";
import { cn } from "@/lib/utils";
import { errorText, resetContent, saveContent } from "./data";
import { PhotoPicker } from "./PhotoPicker";

const pages = [
  ["/", "Home"],
  ["/about", "About"],
  ["/cleaning", "Cleaning"],
  ["/cleaning/domestic", "Domestic cleaning"],
  ["/cleaning/commercial", "Commercial cleaning"],
  ["/cleaning/industrial", "Industrial cleaning"],
  ["/cleaning/post-construction", "Post-construction cleaning"],
  ["/cleaning/specialist", "Specialist cleaning"],
  ["/fumigation", "Fumigation"],
  ["/movers", "Movers"],
  ["/staffing", "Cleaning staff"],
  ["/products", "Products"],
  ["/industries", "Industries"],
  ["/our-work", "Our work"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
  ["/quote", "Get a quote"],
  ["/booking", "Book a service"],
  ["/checkout", "Checkout"],
  ["/estimate", "Price estimate"],
  ["/plans", "Cleaning plans"],
  ["/moving-checklist", "Moving checklist"],
  ["/track", "Track a booking"],
  ["/refer", "Tell a friend"],
  ["/areas", "Areas we serve"],
  ...articles.map((article) => [`/blog/${article.slug}`, `Blog: ${article.title}`] as const),
] as const;

type Picked = Extract<FromPage, { type: "text" | "photo" }>;

function TextForm({
  picked,
  onSaved,
}: {
  picked: Extract<Picked, { type: "text" }>;
  onSaved: (value: string) => void;
}) {
  const [value, setValue] = useState(picked.value);
  const [busy, setBusy] = useState(false);
  const edited = picked.value !== picked.original;

  async function apply(next: string) {
    setBusy(true);
    try {
      if (next === picked.original) await resetContent("text", picked.original);
      else await saveContent("text", picked.original, next);
      toast.success("Saved. The change is live.");
      onSaved(next);
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void apply(value.trim());
      }}
    >
      <Label htmlFor="edit-text">Text</Label>
      <Textarea
        id="edit-text"
        autoFocus
        value={value}
        rows={Math.min(10, Math.max(3, Math.ceil(value.length / 38)))}
        maxLength={4000}
        onChange={(event) => setValue(event.target.value)}
        className="mt-2 text-base"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <Button type="submit" disabled={busy || !value.trim() || value.trim() === picked.value}>
          {busy ? "Saving…" : "Save and publish"}
        </Button>
        {edited ? (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={() => void apply(picked.original)}
          >
            <RotateCcw /> Use original
          </Button>
        ) : null}
      </div>
      {edited ? (
        <p className="mt-3 text-sm text-muted-foreground">Original: {picked.original}</p>
      ) : null}
      <p className="mt-3 text-sm text-muted-foreground">
        If the same words appear in other places on the website, they change there too.
      </p>
    </form>
  );
}

function PhotoForm({
  picked,
  onSaved,
}: {
  picked: Extract<Picked, { type: "photo" }>;
  onSaved: (change: { src?: string; alt?: string }) => void;
}) {
  const [src, setSrc] = useState(picked.src);
  const [alt, setAlt] = useState(picked.alt);
  const [busy, setBusy] = useState(false);
  const logo = picked.key === "moh-shine-mark";

  async function run(work: () => Promise<void>, message: string) {
    setBusy(true);
    try {
      await work();
      toast.success(message);
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PhotoPicker
        src={src}
        folder="pages"
        onUploaded={async (url) => {
          await saveContent("image", picked.key, { url, alt });
          setSrc(url);
          onSaved({ src: url });
          toast.success("Photo replaced. The change is live.");
        }}
      />
      {logo ? null : (
        <div className="mt-4">
          <Label htmlFor="edit-alt">Describe the photo</Label>
          <Input
            id="edit-alt"
            value={alt}
            maxLength={250}
            onChange={(event) => setAlt(event.target.value)}
            className="mt-2 text-base"
          />
          <p className="mt-1.5 text-sm text-muted-foreground">
            Read aloud to blind visitors, and used by Google.
          </p>
          <Button
            type="button"
            className="mt-3"
            disabled={busy || !alt.trim() || alt.trim() === picked.alt}
            onClick={() =>
              void run(async () => {
                const url = new URL(src, window.location.origin).href;
                await saveContent("image", picked.key, { url, alt: alt.trim() });
                onSaved({ alt: alt.trim() });
              }, "Description saved.")
            }
          >
            Save description
          </Button>
        </div>
      )}
      <Button
        type="button"
        variant="outline"
        className="mt-4 w-full"
        disabled={busy}
        onClick={() =>
          void run(async () => {
            await resetContent("image", picked.key);
            onSaved({});
          }, "Original photo restored.")
        }
      >
        <RotateCcw /> Use original photo
      </Button>
      <p className="mt-3 text-sm text-muted-foreground">
        If this photo is used in other places on the website, it changes there too.
      </p>
    </div>
  );
}

export function PageEditor() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [path, setPath] = useState("/");
  const [src, setSrc] = useState("/");
  const [editing, setEditing] = useState(true);
  const [phone, setPhone] = useState(false);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [texts, setTexts] = useState<{ original: string; value: string }[]>([]);
  const [query, setQuery] = useState("");

  const tell = useCallback((message: ToPage) => {
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);

  useEffect(() => {
    const onMessage = (event: MessageEvent<FromPage>) => {
      if (
        event.origin !== window.location.origin ||
        event.source !== frame.current?.contentWindow
      ) {
        return;
      }
      const message = event.data;
      if (message.type === "page") {
        setPath(message.path);
        setTexts(message.texts);
        tell({ type: "mode", editing });
      } else if (message.type === "nothing") {
        setPicked(null);
        toast.info(
          "That is not page text. Phone, email, address and hours are under Contact details, and products are under Products.",
        );
      } else {
        setPicked(message);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [editing, tell]);

  function open(next: string) {
    setPicked(null);
    setTexts([]);
    setQuery("");
    setPath(next);
    if (next === src) frame.current?.contentWindow?.location.assign(next);
    else setSrc(next);
  }

  const shown = texts.filter(({ value }) => value.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row">
      <aside className="flex max-h-[50vh] w-full shrink-0 flex-col overflow-y-auto border-t border-border bg-card p-5 lg:max-h-none lg:w-96 lg:border-r lg:border-t-0">
        {picked ? (
          <>
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="mb-4 self-start text-sm font-bold text-primary"
            >
              Back to all text
            </button>
            <h2 className="font-display text-lg font-bold">
              {picked.type === "text" ? "Edit text" : "Change photo"}
            </h2>
            <div className="mt-4">
              {picked.type === "text" ? (
                <TextForm
                  key={picked.original}
                  picked={picked}
                  onSaved={(value) => {
                    setPicked({ ...picked, value });
                    tell({ type: "refresh" });
                  }}
                />
              ) : (
                <PhotoForm
                  key={picked.key}
                  picked={picked}
                  onSaved={(change) => {
                    if (change.src || change.alt) setPicked({ ...picked, ...change });
                    else setPicked(null);
                    tell({ type: "refresh" });
                  }}
                />
              )}
            </div>
          </>
        ) : (
          <>
            <div className="flex gap-3 rounded-md bg-secondary p-4">
              <MousePointerClick className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm">
                Click any text or photo on the page to change it, or pick from the list below.
              </p>
            </div>
            <Label htmlFor="find-text" className="mt-5">
              Text on this page
            </Label>
            <Input
              id="find-text"
              type="search"
              value={query}
              placeholder="Find a word"
              onChange={(event) => setQuery(event.target.value)}
              className="mt-2 shrink-0 text-base"
            />
            <ul className="mt-3 divide-y divide-border">
              {shown.map((item) => (
                <li key={item.original}>
                  <button
                    type="button"
                    onClick={() => setPicked({ type: "text", ...item })}
                    className="line-clamp-2 w-full py-2.5 text-left text-sm hover:text-primary"
                  >
                    {item.value}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </aside>

      <div className="flex min-h-0 flex-1 flex-col bg-secondary">
        <div className="flex flex-wrap items-center gap-2 border-b border-border bg-card px-4 py-3">
          <select
            aria-label="Page to edit"
            value={path}
            onChange={(event) => open(event.target.value)}
            className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-base font-semibold sm:max-w-xs"
          >
            <optgroup label="Pages">
              {pages.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Single services">
              {serviceCatalogue.map((service) => (
                <option key={service.slug} value={`/services/${service.slug}`}>
                  {service.title}
                </option>
              ))}
            </optgroup>
            {pages.some(([value]) => value === path) || path.startsWith("/services/") ? null : (
              <option value={path}>{path}</option>
            )}
          </select>
          <div className="flex rounded-md border border-input p-0.5" role="group" aria-label="Mode">
            {[true, false].map((mode) => (
              <button
                key={String(mode)}
                type="button"
                aria-pressed={editing === mode}
                onClick={() => {
                  setEditing(mode);
                  tell({ type: "mode", editing: mode });
                }}
                className={cn(
                  "h-9 rounded px-4 text-sm font-bold",
                  editing === mode ? "bg-primary-dark text-white" : "text-foreground",
                )}
              >
                {mode ? "Edit" : "Browse"}
              </button>
            ))}
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={phone ? "Show computer size" : "Show phone size"}
            onClick={() => setPhone(!phone)}
            className="hidden sm:inline-flex"
          >
            {phone ? <Monitor /> : <Smartphone />}
          </Button>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <a href={path} target="_blank" rel="noopener noreferrer">
              <ExternalLink /> Open page
            </a>
          </Button>
        </div>
        <iframe
          ref={frame}
          name={EDITOR_FRAME}
          src={src}
          title="Website page"
          className={cn("mx-auto w-full flex-1 bg-white", phone && "max-w-[390px]")}
        />
      </div>
    </div>
  );
}
