import { useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

import { inEditor, shownTexts } from "@/lib/content";
import type { FromPage, ToPage } from "@/lib/editor-messages";

type Found = { rect: DOMRect; message: FromPage };

function textNodes(root: Element, deep: boolean) {
  if (!deep) return [...root.childNodes].filter((n): n is Text => n.nodeType === Node.TEXT_NODE);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

function editable(node: Text): Found | null {
  const value = node.data.trim();
  const original = value ? shownTexts.get(value) : undefined;
  if (original === undefined) return null;
  const range = document.createRange();
  range.selectNodeContents(node);
  return { rect: range.getBoundingClientRect(), message: { type: "text", original, value } };
}

/** What the pointer is on: text first, then a photo behind it, then the only text inside a button. */
function find(x: number, y: number): Found | null {
  const stack = document.elementsFromPoint(x, y);
  for (const element of stack) {
    for (const node of textNodes(element, false)) {
      const found = editable(node);
      if (!found) continue;
      const { left, right, top, bottom } = found.rect;
      if (x >= left && x <= right && y >= top && y <= bottom) return found;
    }
  }
  const control = stack[0]?.closest("a, button, label, summary");
  if (control) {
    const inside = textNodes(control, true).flatMap((node) => editable(node) ?? []);
    if (inside.length === 1) return inside[0]!;
  }
  const photo = stack.find((el): el is HTMLImageElement => el.matches("img[data-photo]"));
  if (!photo) return null;
  return {
    rect: photo.getBoundingClientRect(),
    message: { type: "photo", key: photo.dataset["photo"]!, src: photo.currentSrc, alt: photo.alt },
  };
}

/** Lets the admin area edit this page by clicking on it. Does nothing for normal visitors. */
export function EditorBridge() {
  const router = useRouter();

  useEffect(() => {
    if (!inEditor() || window.parent === window) return;
    try {
      // Only this website's own admin area may drive the page.
      if (window.parent.location.origin !== window.location.origin) return;
    } catch {
      return;
    }

    let editing = true;
    const send = (message: FromPage) => window.parent.postMessage(message, window.location.origin);

    const outline = document.createElement("div");
    outline.style.cssText =
      "position:fixed;z-index:2147483647;pointer-events:none;display:none;border:2px solid #e42328;border-radius:4px;background:rgb(228 35 40 / 8%)";
    document.body.append(outline);

    const onMove = (event: PointerEvent) => {
      const found = editing ? find(event.clientX, event.clientY) : null;
      if (!found) {
        outline.style.display = "none";
        return;
      }
      const { left, top, width, height } = found.rect;
      Object.assign(outline.style, {
        display: "block",
        left: `${left - 4}px`,
        top: `${top - 4}px`,
        width: `${width + 8}px`,
        height: `${height + 8}px`,
      });
    };
    const onScroll = () => {
      outline.style.display = "none";
    };
    const block = (event: Event) => {
      if (!editing) return;
      event.preventDefault();
      event.stopPropagation();
    };
    const onClick = (event: MouseEvent) => {
      if (!editing) return;
      block(event);
      send(find(event.clientX, event.clientY)?.message ?? { type: "nothing" });
    };

    let lastList = "";
    const sendPage = () => {
      const texts = new Map<string, string>();
      const add = (value: string) => {
        const original = shownTexts.get(value.trim());
        if (original !== undefined) texts.set(original, value.trim());
      };
      // The page itself first, then the header, menu and footer.
      const main = document.querySelector("main");
      if (main) for (const node of textNodes(main, true)) add(node.data);
      for (const node of textNodes(document.body, true)) add(node.data);
      for (const field of document.querySelectorAll("[placeholder]")) {
        add(field.getAttribute("placeholder") ?? "");
      }
      const message: FromPage = {
        type: "page",
        path: window.location.pathname,
        texts: [...texts].map(([original, value]) => ({ original, value })),
      };
      const list = JSON.stringify(message);
      if (list === lastList) return;
      lastList = list;
      send(message);
    };
    // Parts of the page become ready at different times, and change as it is used.
    const timer = window.setInterval(sendPage, 700);

    const onMessage = (event: MessageEvent<ToPage>) => {
      if (event.source !== window.parent || event.origin !== window.location.origin) return;
      if (event.data.type === "mode") {
        editing = event.data.editing;
        outline.style.display = "none";
      } else if (event.data.type === "refresh") {
        void router.invalidate();
      }
    };

    window.addEventListener("message", onMessage);
    document.addEventListener("pointermove", onMove);
    document.addEventListener("scroll", onScroll, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", block, true);
    sendPage();
    return () => {
      window.clearInterval(timer);
      outline.remove();
      window.removeEventListener("message", onMessage);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", block, true);
    };
  }, [router]);

  return null;
}
