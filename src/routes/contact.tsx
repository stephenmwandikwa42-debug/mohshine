import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";

import { CTABand, InfoCard, PageHero, Section } from "@/components/site/ui";
import { createServiceRequest } from "@/lib/service-requests.functions";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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

export const Route = createFileRoute("/contact")({
  head: () =>
    seo({
      path: "/contact",
      title: "Contact MOH SHINE | Cleaning & Fumigation Nairobi",
      description:
        "Call, WhatsApp or message MOH SHINE in Nairobi about cleaning, fumigation, movers, cleaning staff or cleaning products.",
      crumbs: [{ name: "Contact", path: "/contact" }],
    }),
  component: Page,
});

const serviceOptions = [
  "Domestic Cleaning",
  "Commercial Cleaning",
  "Industrial Cleaning",
  "Post-Construction Cleaning",
  "Specialist Cleaning",
  "Fumigation",
  "Cleaning Products",
  "Cleaning Staff",
  "Movers",
  "Other",
];

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  location: z.string().min(2, "Please provide a location"),
  message: z.string().min(5, "Please tell us what you need"),
});

type FormValues = z.infer<typeof schema>;

function Page() {
  const tx = useText();
  const { site, whatsappLink } = useSite();
  const [submitted, setSubmitted] = useState(false);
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
      name: "",
      phone: "",
      email: "",
      service: "",
      location: "",
      message: "",
    },
  });

  const service = watch("service");

  const onSubmit = async (values: FormValues) => {
    try {
      await createServiceRequest({
        data: {
          serviceSlug: "contact",
          serviceTitle: `Message: ${values.service}`,
          name: values.name,
          phone: values.phone,
          email: values.email ?? "",
          location: values.location,
          preferredDate: "",
          details: values.message,
          contactMethod: "phone",
        },
      });
      setSubmitted(true);
      reset();
    } catch (error) {
      console.error(error);
      toast.error(tx("Your message was not sent. Please call or WhatsApp us instead."));
    }
  };

  return (
    <>
      <PageHero
        form
        image={heroImages.contact.src}
        imageAlt={heroImages.contact.alt}
        eyebrow="Contact"
        title="Contact"
        intro="Need cleaning, fumigation, cleaning staff, cleaning products or moving services? Tell us what you need and our team will guide you on the next step."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {submitted ? (
              <div className="rounded-lg border border-border bg-card p-8 shadow-card">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 size-7 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-xl font-bold text-foreground">
                      {tx("Message Sent")}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tx(
                        "Thank you for getting in touch. Our team will review your message and respond.",
                      )}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={whatsappLink(
                          "Hello MOH SHINE, I have just sent a message through your website.",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />{" "}
                        {tx("Continue on WhatsApp")}
                      </a>
                      <Button variant="outline" onClick={() => setSubmitted(false)}>
                        {tx("Send another message")}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                <div className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8">
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {tx("Send a Message")}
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
                          {serviceOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {tx(option)}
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

                    <div className="sm:col-span-2">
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

                    <div className="sm:col-span-2">
                      <Label htmlFor="message">{tx("Message *")}</Label>
                      <Textarea
                        id="message"
                        rows={5}
                        className="mt-1.5"
                        placeholder={tx("Tell us what you need and when you need it.")}
                        aria-invalid={!!errors.message}
                        {...register("message")}
                      />
                      {errors.message ? (
                        <p className="mt-1.5 text-xs text-destructive">
                          {tx(errors.message.message ?? "")}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-6">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="h-12 px-8 text-sm font-bold uppercase tracking-wide"
                    >
                      {isSubmitting ? tx("Sending...") : tx("Send Message")}
                    </Button>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {tx("For an immediate response, please call or WhatsApp us directly.")}
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <InfoCard title="Talk to Us">
              <ul className="lg:space-y-4">
                <li className="flex min-h-11 items-center gap-2.5 lg:min-h-0">
                  <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <a
                    href={site.phoneHref}
                    className="tap font-semibold text-foreground hover:text-primary"
                  >
                    {site.phoneDisplay}
                  </a>
                </li>
                <li className="flex min-h-11 items-center gap-2.5 lg:min-h-0">
                  <MessageCircle className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <a
                    href={whatsappLink("Hello MOH SHINE, I would like to ask about your services.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap font-semibold text-foreground hover:text-primary"
                  >
                    {tx("WhatsApp")} {site.whatsappDisplay}
                  </a>
                </li>
                <li className="flex min-h-11 items-center gap-2.5 lg:min-h-0">
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  {site.emailHref ? (
                    <a
                      href={site.emailHref}
                      className="tap font-semibold text-foreground hover:text-primary"
                    >
                      {site.emailDisplay}
                    </a>
                  ) : (
                    <span>{site.emailDisplay}</span>
                  )}
                </li>
                <li className="flex min-h-11 items-center gap-2.5 lg:min-h-0">
                  <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{site.addressDisplay}</span>
                </li>
              </ul>
            </InfoCard>

            <InfoCard title="Business Hours">
              <ul className="space-y-2.5">
                {site.hours.map((entry) => (
                  <li key={entry.day} className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-foreground">{entry.day}</span>
                      <br />
                      {entry.time}
                    </span>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard title="Service Areas">
              <p>
                {tx(
                  "We serve residential, commercial and industrial clients across the areas we cover. Tell us your location and we will confirm whether our teams can attend and how soon.",
                )}
              </p>
            </InfoCard>
          </div>
        </div>
      </Section>

      <CTABand
        title="Need a Price?"
        text="Use the quote form to give us the details of the job and we will come back with the next step."
      />
    </>
  );
}
