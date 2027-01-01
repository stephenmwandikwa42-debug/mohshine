import { Link } from "@tanstack/react-router";
import {
  Menu,
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  X,
  ShoppingCart,
  Languages,
} from "lucide-react";
import { useEffect, useState } from "react";

import brandMark from "@/assets/moh-shine-mark.webp";
import { useCart } from "@/lib/cart";
import { mainNav, type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Img, useLanguage, useSite, useText } from "@/lib/content";

function LanguageSwitch({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const next = language === "en" ? "sw" : "en";
  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLanguage(next)}
      className={cn("flex items-center gap-1.5", className)}
    >
      <Languages className="size-4" aria-hidden="true" />
      {next === "sw" ? "Kiswahili" : "English"}
    </button>
  );
}

function TopBar() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  return (
    <div className="hidden bg-primary-dark text-xs text-white/85 md:block">
      <div className="container-page flex h-9 items-center justify-between gap-4">
        <p className="font-medium tracking-wide">{tx(site.serviceStrip)}</p>
        <div className="flex items-center gap-5">
          <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5 text-brand-gold" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          {site.emailHref ? (
            <a href={site.emailHref} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="size-3.5 text-brand-gold" aria-hidden="true" />
              {site.emailDisplay}
            </a>
          ) : null}
          <a
            href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white"
          >
            <MessageCircle className="size-3.5 text-brand-gold" aria-hidden="true" />
            {tx("WhatsApp")}
          </a>
          <LanguageSwitch className="h-9 font-semibold hover:text-white" />
        </div>
      </div>
    </div>
  );
}

function Wordmark() {
  const tx = useText();
  const { site } = useSite();
  return (
    <Link
      to="/"
      className="flex min-w-0 items-center gap-2.5"
      aria-label={`${site.shortName} home`}
    >
      <Img
        src={brandMark}
        alt=""
        width={52}
        height={52}
        className="size-10 shrink-0 object-contain sm:size-12"
      />
      <span className="block leading-tight">
        <span className="block whitespace-nowrap font-display text-base font-extrabold text-primary-dark lg:text-lg">
          {tx("MOH SHINE")}
        </span>
        <span className="hidden whitespace-nowrap text-[10px] sm:block font-semibold uppercase text-muted-foreground">
          {tx("Cleaners Movers & Fumigation")}
        </span>
      </span>
    </Link>
  );
}

function DesktopDropdown({ item }: { item: NavItem }) {
  const tx = useText();
  if (!item.children) return null;

  return (
    <div
      className={cn(
        "invisible absolute left-0 top-full translate-y-1 rounded-md border border-border bg-popover p-2 opacity-0 shadow-lift transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
        item.columns === 2 ? "grid w-[34rem] grid-cols-2 gap-1" : "w-64",
      )}
    >
      {item.children.map((child) =>
        child.children ? (
          <div key={`${child.to}-${child.hash ?? child.label}`} className="group/sub relative">
            <Link
              to={child.to}
              {...(child.params ? { params: child.params } : {})}
              {...(child.hash ? { hash: child.hash } : {})}
              className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-primary-dark"
            >
              {tx(child.label)}
              <ChevronDown
                className="size-3.5 -rotate-90 text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
            <div className="invisible absolute left-full top-0 ml-1 w-60 translate-x-1 rounded-md border border-border bg-popover p-2 opacity-0 shadow-lift transition-all group-hover/sub:visible group-hover/sub:translate-x-0 group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:translate-x-0 group-focus-within/sub:opacity-100">
              {child.children.map((grandchild) => (
                <Link
                  key={`${grandchild.to}-${grandchild.hash ?? grandchild.label}`}
                  to={grandchild.to}
                  {...(grandchild.params ? { params: grandchild.params } : {})}
                  {...(grandchild.hash ? { hash: grandchild.hash } : {})}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary-dark"
                >
                  {tx(grandchild.label)}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <Link
            key={`${child.to}-${child.hash ?? child.label}`}
            to={child.to}
            {...(child.params ? { params: child.params } : {})}
            {...(child.hash ? { hash: child.hash } : {})}
            className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-primary-dark [&.active]:text-primary"
          >
            {tx(child.label)}
          </Link>
        ),
      )}
    </div>
  );
}

export function Header() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The page behind stays still while the menu is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openSubgroup, setOpenSubgroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <TopBar />
      <div
        className={cn(
          "border-b border-border bg-background/95 backdrop-blur transition-shadow",
          scrolled && "shadow-card",
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-18">
          <Wordmark />

          <nav aria-label={tx("Main")} className="hidden items-center lg:flex">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.to} className="group relative">
                  <Link
                    to={item.to}
                    className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-semibold text-foreground transition-colors hover:text-primary [&.active]:text-primary xl:px-3"
                  >
                    {tx(item.label)}
                    <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                  <DesktopDropdown item={item} />
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-md px-2.5 py-2 text-sm font-semibold text-foreground transition-colors hover:text-primary [&.active]:text-primary xl:px-3"
                >
                  {tx(item.label)}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="flex size-10 items-center justify-center rounded-md border border-border text-primary md:hidden"
              aria-label={`Call ${site.phoneDisplay}`}
            >
              <Phone className="size-4.5" aria-hidden="true" />
            </a>
            <Link
              to="/checkout"
              aria-label={`Basket, ${count} item${count === 1 ? "" : "s"}`}
              className="relative flex size-10 items-center justify-center rounded-md border border-border text-primary"
            >
              <ShoppingCart className="size-4.5" aria-hidden="true" />
              {count > 0 ? (
                <span
                  key={count}
                  className="motion-pop absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-brand-red-foreground"
                >
                  {count}
                </span>
              ) : null}
            </Link>
            <Link
              to="/booking"
              className="hidden h-10 items-center justify-center rounded-md border border-primary whitespace-nowrap px-3 text-sm font-bold uppercase tracking-wide text-primary transition-colors hover:bg-accent xl:inline-flex"
            >
              {tx("Book Now")}
            </Link>
            <Link
              to="/quote"
              className="hidden h-10 items-center justify-center rounded-md bg-brand-red whitespace-nowrap px-3 text-sm font-bold uppercase tracking-wide text-brand-red-foreground transition-colors hover:bg-brand-red/90 xl:inline-flex"
            >
              {tx("Get Quote")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={tx("Open menu")}
              className="flex size-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-background duration-200 animate-in fade-in slide-in-from-right-6 lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Wordmark />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={tx("Close menu")}
              className="flex size-10 items-center justify-center rounded-md border border-border"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <nav
            aria-label={tx("Mobile")}
            className="h-[calc(100dvh-8.5rem)] overflow-y-auto overscroll-contain px-4 py-3"
          >
            <LanguageSwitch className="min-h-12 w-full border-b border-border/70 text-base font-bold text-primary" />
            {mainNav.map((item) => (
              <div key={item.to} className="border-b border-border/70">
                <div className="flex items-center justify-between">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block flex-1 py-3.5 font-display text-base font-bold text-foreground"
                  >
                    {tx(item.label)}
                  </Link>
                  {item.children ? (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} links`}
                      aria-expanded={openGroup === item.label}
                      onClick={() => {
                        setOpenGroup(openGroup === item.label ? null : item.label);
                        setOpenSubgroup(null);
                      }}
                      className="flex size-11 items-center justify-center rounded-md text-muted-foreground"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform",
                          openGroup === item.label && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : null}
                </div>
                {item.children && openGroup === item.label ? (
                  <div className="pb-3 pl-3">
                    {item.children.map((child) =>
                      child.children ? (
                        <div
                          key={`${child.to}-${child.label}`}
                          className="border-l border-border pl-3"
                        >
                          <div className="flex items-center justify-between">
                            <Link
                              to={child.to}
                              {...(child.params ? { params: child.params } : {})}
                              {...(child.hash ? { hash: child.hash } : {})}
                              onClick={() => setOpen(false)}
                              className="block flex-1 py-3 text-base font-semibold text-foreground"
                            >
                              {tx(child.label)}
                            </Link>
                            <button
                              type="button"
                              aria-label={`Toggle ${child.label} links`}
                              aria-expanded={openSubgroup === child.label}
                              onClick={() =>
                                setOpenSubgroup(openSubgroup === child.label ? null : child.label)
                              }
                              className="flex size-11 items-center justify-center rounded-md text-muted-foreground"
                            >
                              <ChevronDown
                                className={cn(
                                  "size-4 transition-transform",
                                  openSubgroup === child.label && "rotate-180",
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          {openSubgroup === child.label ? (
                            <div className="pb-2 pl-3">
                              {child.children.map((grandchild) => (
                                <Link
                                  key={`${grandchild.to}-${grandchild.hash ?? grandchild.label}`}
                                  to={grandchild.to}
                                  {...(grandchild.params ? { params: grandchild.params } : {})}
                                  {...(grandchild.hash ? { hash: grandchild.hash } : {})}
                                  onClick={() => setOpen(false)}
                                  className="block py-3 text-base font-medium text-muted-foreground"
                                >
                                  {tx(grandchild.label)}
                                </Link>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <Link
                          key={`${child.to}-${child.hash ?? child.label}`}
                          to={child.to}
                          {...(child.params ? { params: child.params } : {})}
                          {...(child.hash ? { hash: child.hash } : {})}
                          onClick={() => setOpen(false)}
                          className="block py-3 text-base font-medium text-muted-foreground"
                        >
                          {tx(child.label)}
                        </Link>
                      ),
                    )}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
          <div className="fixed inset-x-0 bottom-0 grid grid-cols-4 gap-2 border-t border-border bg-background p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
            <a
              href={site.phoneHref}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-border text-sm font-semibold"
            >
              <Phone className="size-4" aria-hidden="true" /> {tx("Call")}
            </a>
            <a
              href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={tx("Chat with MOH SHINE on WhatsApp")}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-primary text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> {tx("Chat")}
            </a>
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-md border border-primary text-sm font-bold text-primary"
            >
              {tx("Book")}
            </Link>
            <Link
              to="/quote"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 items-center justify-center rounded-md bg-brand-red text-sm font-bold text-brand-red-foreground"
            >
              {tx("Quote")}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
