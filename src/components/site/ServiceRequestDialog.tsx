import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { toast } from "sonner";

import { createServiceRequest } from "@/lib/service-requests.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useSite, useText } from "@/lib/content";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(40),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email")
    .max(255)
    .optional()
    .or(z.literal("")),
  location: z.string().trim().min(2, "Please provide a location").max(200),
  preferredDate: z.string().optional(),
  details: z.string().trim().min(5, "Please add a few details about the job").max(2000),
  contactMethod: z.string().min(1, "Please choose a preferred contact method"),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  serviceSlug: string;
  serviceTitle: string;
  triggerLabel?: string;
  triggerClassName?: string;
};

export function ServiceRequestDialog({
  serviceSlug,
  serviceTitle,
  triggerLabel = "Get This Service",
  triggerClassName,
}: Props) {
  const tx = useText();
  const { whatsappLink } = useSite();
  const [open, setOpen] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      location: "",
      preferredDate: "",
      details: "",
      contactMethod: "",
    },
  });

  const contactMethod = watch("contactMethod");

  const onSubmit = async (values: FormValues) => {
    try {
      const result = await createServiceRequest({
        data: {
          serviceSlug,
          serviceTitle,
          name: values.name,
          phone: values.phone,
          email: values.email ?? "",
          location: values.location,
          preferredDate: values.preferredDate ?? "",
          details: values.details,
          contactMethod: values.contactMethod,
        },
      });
      setReference(result.reference);
      toast.success("Request received — we'll be in touch shortly.");
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Your request was not sent. Please call or WhatsApp us instead.");
    }
  };

  const waMessage = `Hello MOH SHINE, I would like to request ${serviceTitle}. My location is ____.`;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setReference(null);
      }}
    >
      <DialogTrigger asChild>
        <button type="button" className={triggerClassName}>
          {tx(triggerLabel)}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-lg">
        {reference ? (
          <div className="py-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-7 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <DialogHeader className="px-7 sm:px-0 sm:pr-7">
                  <DialogTitle>{tx("Thank You")}</DialogTitle>
                  <DialogDescription>
                    {tx("Your request for")} {tx(serviceTitle)} {tx("has been received (ref")}{" "}
                    {reference}
                    {tx("). Our team will contact you about the next step.")}
                  </DialogDescription>
                </DialogHeader>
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
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    {tx("Close")}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader className="px-7 sm:px-0 sm:pr-7">
              <DialogTitle>
                {tx("Request")} {tx(serviceTitle)}
              </DialogTitle>
              <DialogDescription>
                {tx(
                  "Tell us where and what you need — we'll confirm scope and pricing with you directly.",
                )}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-2 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="sr-name">{tx("Name *")}</Label>
                  <Input
                    id="sr-name"
                    className="mt-1.5"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.name.message}</p>
                  ) : null}
                </div>
                <div>
                  <Label htmlFor="sr-phone">{tx("Phone *")}</Label>
                  <Input
                    id="sr-phone"
                    type="tel"
                    inputMode="tel"
                    className="mt-1.5"
                    autoComplete="tel"
                    aria-invalid={!!errors.phone}
                    {...register("phone")}
                  />
                  {errors.phone ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.phone.message}</p>
                  ) : null}
                </div>
                <div>
                  <Label htmlFor="sr-email">{tx("Email")}</Label>
                  <Input
                    id="sr-email"
                    type="email"
                    inputMode="email"
                    className="mt-1.5"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>
                  ) : null}
                </div>
                <div>
                  <Label htmlFor="sr-location">{tx("Location *")}</Label>
                  <Input
                    id="sr-location"
                    className="mt-1.5"
                    placeholder="Area / town"
                    autoComplete="address-level2"
                    aria-invalid={!!errors.location}
                    {...register("location")}
                  />
                  {errors.location ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.location.message}</p>
                  ) : null}
                </div>
                <div>
                  <Label htmlFor="sr-date">{tx("Preferred Date")}</Label>
                  <Input
                    id="sr-date"
                    type="date"
                    className="mt-1.5"
                    {...register("preferredDate")}
                  />
                </div>
                <div>
                  <Label htmlFor="sr-contact">{tx("Preferred Contact Method *")}</Label>
                  <Select
                    value={contactMethod}
                    onValueChange={(v) => setValue("contactMethod", v, { shouldValidate: true })}
                  >
                    <SelectTrigger
                      id="sr-contact"
                      className="mt-1.5"
                      aria-invalid={!!errors.contactMethod}
                    >
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phone">{tx("Phone")}</SelectItem>
                      <SelectItem value="whatsapp">{tx("WhatsApp")}</SelectItem>
                      <SelectItem value="email">{tx("Email")}</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.contactMethod ? (
                    <p className="mt-1.5 text-xs text-destructive">
                      {errors.contactMethod.message}
                    </p>
                  ) : null}
                </div>
              </div>
              <div>
                <Label htmlFor="sr-details">{tx("Tell Us About the Job *")}</Label>
                <Textarea
                  id="sr-details"
                  className="mt-1.5"
                  rows={4}
                  placeholder="Size, condition, number of rooms, pest type, moving details, etc."
                  aria-invalid={!!errors.details}
                  {...register("details")}
                />
                {errors.details ? (
                  <p className="mt-1.5 text-xs text-destructive">{errors.details.message}</p>
                ) : null}
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="h-12 w-full text-sm font-bold uppercase tracking-wide"
              >
                {isSubmitting ? tx("Submitting...") : tx("Submit Request")}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
