import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

import { PageHero, Section, SectionHead, InfoCard } from "@/components/site/ui";
import { createServiceRequest } from "@/lib/service-requests.functions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { heroImages } from "@/lib/images";
import { useSite, useText } from "@/lib/content";
import { seo } from "@/lib/seo";

/** Other pages can fill in part of the form, for example from the price estimate. */
type Prefill = { service?: string; property?: string; details?: string };

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): Prefill =>
    Object.fromEntries(
      ["service", "property", "details"].flatMap((key) => {
        const value = search[key];
        return typeof value === "string" ? [[key, value.slice(0, 1500)]] : [];
      }),
    ),
  head: () =>
    seo({
      path: "/quote",
      title: "Get a Cleaning, Fumigation or Moving Quote | MOH SHINE",
      description:
        "Tell MOH SHINE what you need and get a quote for cleaning, fumigation, movers, cleaning staff or cleaning products in Nairobi.",
      crumbs: [{ name: "Get a Quote", path: "/quote" }],
    }),
  component: Page,
});

const serviceOptions = [
  { value: "domestic", label: "Domestic Cleaning" },
  { value: "commercial", label: "Commercial Cleaning" },
  { value: "industrial", label: "Industrial Cleaning" },
  { value: "post-construction", label: "Post-Construction" },
  { value: "fumigation", label: "Fumigation" },
  { value: "products", label: "Products" },
  { value: "staffing", label: "Staffing" },
  { value: "movers", label: "Movers" },
] as const;

const schema = z.object({
  service: z.string().min(1, "Please select a service"),
  propertyType: z.string().min(1, "Please tell us the property type"),
  location: z.string().min(2, "Please provide a location"),
  preferredDate: z.string().optional(),
  siteVisit: z.boolean().optional(),
  details: z.string().min(5, "Please add a few details about the request"),
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  contactMethod: z.string().min(1, "Please choose a preferred contact method"),
});

type FormValues = z.infer<typeof schema>;

function Page() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  const prefill = Route.useSearch();
  const [reference, setReference] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      service: serviceOptions.some((option) => option.value === prefill.service)
        ? prefill.service!
        : "",
      propertyType: prefill.property ?? "",
      location: "",
      preferredDate: "",
      siteVisit: false,
      details: prefill.details ?? "",
      name: "",
      phone: "",
      email: "",
      contactMethod: "",
    },
  });

  const service = watch("service");
  const contactMethod = watch("contactMethod");

  const onSubmit = async (values: FormValues) => {
    const label = serviceOptions.find((s) => s.value === values.service)?.label ?? values.service;
    try {
      const result = await createServiceRequest({
        data: {
          serviceSlug: `quote-${values.service}`,
          serviceTitle: `Quote: ${label}`,
          name: values.name,
          phone: values.phone,
          email: values.email ?? "",
          location: values.location,
          preferredDate: values.preferredDate ?? "",
          details: `Property: ${values.propertyType}\nSite visit: ${values.siteVisit ? "yes" : "no"}\n${values.details}`,
          contactMethod: values.contactMethod,
        },
      });
      setReference(result.reference);
      reset();
    } catch (error) {
      console.error(error);
      toast.error(tx("Your request was not sent. Please call or WhatsApp us instead."));
    }
  };

  const waMessage = service
    ? `Hello MOH SHINE, I would like a quotation for ${
        serviceOptions.find((s) => s.value === service)?.label ?? "your services"
      }. My location is ____.`
    : "Hello MOH SHINE, I would like to request a quotation.";

  return (
    <>
      <PageHero
        form
        image={heroImages.quote.src}
        imageAlt={heroImages.quote.alt}
        eyebrow="Get Quote"
        title="Get Quote"
        intro="Tell us what you need. The form will ask only for information relevant to the selected service."
      />

      <Section id="quote-form">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            {reference ? (
              <div className="rounded-lg border border-border bg-card p-8 shadow-card">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-7 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      {tx("Thank You")}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tx("Your request has been received. Your reference is")} {reference}
                      {tx(
                        ". Our team will review the information and contact you about the next step.",
                      )}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={whatsappLink(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />{" "}
                        {tx("Continue on WhatsApp")}
                      </a>
                      <Button asChild variant="outline" className="h-11">
                        <Link to="/track" search={{ ref: reference }}>
                          {tx("Track this request")}
                        </Link>
                      </Button>
                      <Button variant="outline" onClick={() => setReference(null)}>
                        {tx("Submit another request")}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
                <div className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8">
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {tx("What Do You Need?")}
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="service">{tx("Service *")}</Label>
                      <Select
                        value={service}
                        onValueChange={(v) => setValue("service", v, { shouldValidate: true })}
                      >
                        <SelectTrigger
                          id="service"
                          className="mt-1.5"
                          aria-invalid={!!errors.service}
                        >
                          <SelectValue placeholder={tx("Select a service")} />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {tx(opt.label)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.service.message ?? "")}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <Label htmlFor="propertyType">{tx("Property / Facility Type *")}</Label>
                      <Input
                        id="propertyType"
                        className="mt-1.5"
                        placeholder={tx("e.g. Apartment, Office, Warehouse")}
                        autoComplete="off"
                        aria-invalid={!!errors.propertyType}
                        {...register("propertyType")}
                      />
                      {errors.propertyType ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.propertyType.message ?? "")}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <Label htmlFor="location">{tx("Location *")}</Label>
                      <Input
                        id="location"
                        className="mt-1.5"
                        placeholder={tx("Area / town")}
                        autoComplete="address-level2"
                        aria-invalid={!!errors.location}
                        {...register("location")}
                      />
                      {errors.location ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.location.message ?? "")}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <Label htmlFor="preferredDate">{tx("Preferred Date")}</Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        className="mt-1.5"
                        {...register("preferredDate")}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-2.5">
                    <Checkbox
                      id="siteVisit"
                      className="mt-0.5 size-5"
                      checked={watch("siteVisit") ?? false}
                      onCheckedChange={(c) => setValue("siteVisit", c === true)}
                    />
                    <Label htmlFor="siteVisit" className="py-1 text-sm font-normal leading-relaxed">
                      {tx(
                        "Request a site visit (recommended for industrial, commercial contracts, post-construction, large properties and staffing contracts)",
                      )}
                    </Label>
                  </div>

                  <div className="mt-5">
                    <Label htmlFor="details">{tx("Additional Information *")}</Label>
                    <Textarea
                      id="details"
                      className="mt-1.5"
                      rows={5}
                      placeholder={tx(
                        "Describe the work — size, condition, number of rooms/floors, frequency, pest type, quantities, moving details, etc.",
                      )}
                      aria-invalid={!!errors.details}
                      {...register("details")}
                    />
                    {errors.details ? (
                      <p className="mt-1.5 text-xs text-destructive">
                        {tx(errors.details.message ?? "")}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8">
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {tx("Your Details")}
                  </h2>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">{tx("Name *")}</Label>
                      <Input
                        id="name"
                        className="mt-1.5"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        {...register("name")}
                      />
                      {errors.name ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.name.message ?? "")}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <Label htmlFor="phone">{tx("Phone *")}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        className="mt-1.5"
                        autoComplete="tel"
                        aria-invalid={!!errors.phone}
                        {...register("phone")}
                      />
                      {errors.phone ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.phone.message ?? "")}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <Label htmlFor="email">{tx("Email")}</Label>
                      <Input
                        id="email"
                        type="email"
                        inputMode="email"
                        className="mt-1.5"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        {...register("email")}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.email.message ?? "")}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <Label htmlFor="contactMethod">{tx("Preferred Contact Method *")}</Label>
                      <Select
                        value={contactMethod}
                        onValueChange={(v) =>
                          setValue("contactMethod", v, { shouldValidate: true })
                        }
                      >
                        <SelectTrigger
                          id="contactMethod"
                          className="mt-1.5"
                          aria-invalid={!!errors.contactMethod}
                        >
                          <SelectValue placeholder={tx("Select an option")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="phone">{tx("Phone")}</SelectItem>
                          <SelectItem value="whatsapp">{tx("WhatsApp")}</SelectItem>
                          <SelectItem value="email">{tx("Email")}</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.contactMethod ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.contactMethod.message ?? "")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="h-12 px-8 text-sm font-bold uppercase tracking-wide"
                  >
                    {isSubmitting ? tx("Submitting...") : tx("Submit Request")}
                  </Button>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {tx("For an immediate response, please call or WhatsApp us directly.")}
                  </p>
                </div>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <InfoCard title="What Happens Next">
              <ol className="space-y-3">
                <li className="flex gap-2.5">
                  <span className="font-bold text-primary">1.</span>
                  <span>{tx("Our team reviews the details you've submitted.")}</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-primary">2.</span>
                  <span>
                    {tx(
                      "We contact you by your preferred method to confirm scope and, if needed, arrange a site visit.",
                    )}
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-primary">3.</span>
                  <span>{tx("We provide a quotation based on the actual work required.")}</span>
                </li>
              </ol>
            </InfoCard>

            <InfoCard title="Prefer to Talk Now?">
              <p>{tx("For an immediate response, call or WhatsApp us directly.")}</p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={site.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                >
                  <Phone className="size-4" aria-hidden="true" /> {site.phoneDisplay}
                </a>
                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border px-5 text-sm font-semibold hover:bg-secondary"
                >
                  <MessageCircle className="size-4" aria-hidden="true" /> {tx("WhatsApp Us")}
                </a>
              </div>
            </InfoCard>

            <InfoCard title="Site Visits">
              <div className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  {tx(
                    'Industrial cleaning, commercial contracts, post-construction cleaning, large properties and staffing contracts are best assessed on site. Tick "Request a site visit" above and we\'ll arrange a convenient time.',
                  )}
                </p>
              </div>
            </InfoCard>
          </div>
        </div>
      </Section>
    </>
  );
}
