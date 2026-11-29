"use client";

import { useState, useEffect, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactFormSchema } from "@/schema/contact.schema";
import { toast } from "sonner";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { ContactUserType } from "@/types/contact.types";
import { usePathname } from "next/navigation";
import { isLedgerPath } from "@/lib/ledger";

type FormErrors = {
  name?: string;
  email?: string;
  phone_number?: string;
  subject?: string;
  message?: string;
};

type PrefillData = {
  name: string;
  email: string;
  phone_number: string;
  user_type: ContactUserType;
};

export function ContactForm() {
  const pathname = usePathname();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoadingPrefill, setIsLoadingPrefill] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    subject: "",
    message: "",
    user_type: "guest" as ContactUserType,
    honeypot: "",
  });

  // Fetch prefill data on mount
  useEffect(() => {
    const fetchPrefillData = async () => {
      try {
        const response = await fetch("/api/contact/prefill");
        if (response.ok) {
          const data: PrefillData = await response.json();
          setFormData((prev) => ({
            ...prev,
            name: data.name || prev.name,
            email: data.email || prev.email,
            phone_number: data.phone_number || prev.phone_number,
            user_type: data.user_type || prev.user_type,
          }));
        }
      } catch (error) {
        console.error("Failed to fetch prefill data:", error);
      } finally {
        setIsLoadingPrefill(false);
      }
    };

    fetchPrefillData();
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleUserTypeChange = (value: ContactUserType) => {
    setFormData((prev) => ({ ...prev, user_type: value }));
  };

  const resetForm = () => {
    // Only reset subject and message, keep user's prefilled contact info
    setFormData((prev) => ({
      ...prev,
      subject: "",
      message: "",
      honeypot: "",
    }));
    setErrors({});
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    // Validate with Zod
    const validationResult = contactFormSchema.safeParse(formData);

    if (!validationResult.success) {
      const fieldErrors: FormErrors = {};
      const flatErrors = validationResult.error.flatten().fieldErrors;
      
      if (flatErrors.name) fieldErrors.name = flatErrors.name[0];
      if (flatErrors.email) fieldErrors.email = flatErrors.email[0];
      if (flatErrors.phone_number) fieldErrors.phone_number = flatErrors.phone_number[0];
      if (flatErrors.subject) fieldErrors.subject = flatErrors.subject[0];
      if (flatErrors.message) fieldErrors.message = flatErrors.message[0];
      
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message");
      }

      toast.success("Message sent successfully!", {
        description: "We'll get back to you as soon as possible.",
      });

      setIsSuccess(true);
      resetForm();
    } catch (error) {
      toast.error("Failed to send message", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show loading skeleton while fetching prefill data
  if (isLoadingPrefill) {
    return (
      <Card className="rounded-lg border-border bg-card p-5 shadow-none sm:p-8">
        <div className="space-y-6 animate-pulse">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="h-4 w-20 bg-muted rounded"></div>
              <div className="h-10 bg-muted rounded"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 w-24 bg-muted rounded"></div>
              <div className="h-10 bg-muted rounded"></div>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="h-4 w-28 bg-muted rounded"></div>
              <div className="h-10 bg-muted rounded"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 w-16 bg-muted rounded"></div>
              <div className="h-10 bg-muted rounded"></div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-4 w-16 bg-muted rounded"></div>
            <div className="h-10 bg-muted rounded"></div>
          </div>
          <div className="space-y-2">
            <div className="h-4 w-16 bg-muted rounded"></div>
            <div className="h-32 bg-muted rounded"></div>
          </div>
          <div className="h-10 w-40 bg-muted rounded"></div>
        </div>
      </Card>
    );
  }

  if (isSuccess) {
    return (
      <Card className="rounded-lg border-border bg-card p-8 text-center shadow-none">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand">
            <CheckCircle2 className="h-7 w-7 text-brand-foreground" />
          </div>
          <h3 className="text-xl font-semibold">
            Message sent
          </h3>
          <p className="text-muted-foreground max-w-md">
            Thank you for reaching out. Our team will review your message and
            get back to you as soon as possible.
          </p>
          <Button
            variant="outline"
            onClick={() => setIsSuccess(false)}
            className="mt-4 border-foreground/25 hover:border-foreground hover:bg-accent"
          >
            Send another message
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="rounded-lg border-border bg-card p-5 shadow-none sm:p-8">
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Honeypot field - hidden from users, bots will fill it */}
        <div
          className="absolute -left-[9999px] opacity-0"
          aria-hidden="true"
          tabIndex={-1}
        >
          <Label htmlFor="website">Website</Label>
          <Input
            type="text"
            id="website"
            name="honeypot"
            autoComplete="off"
            tabIndex={-1}
            value={formData.honeypot}
            onChange={handleInputChange}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              name="name"
              placeholder="Juan Dela Cruz"
              value={formData.name}
              onChange={handleInputChange}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Phone Number */}
          <div className="space-y-2">
            <Label htmlFor="phone_number">Phone Number (Optional)</Label>
            <Input
              id="phone_number"
              name="phone_number"
              type="tel"
              placeholder="09XX XXX XXXX"
              value={formData.phone_number}
              onChange={handleInputChange}
              className={errors.phone_number ? "border-destructive" : ""}
            />
            {errors.phone_number && (
              <p className="text-sm text-destructive">
                {errors.phone_number}
              </p>
            )}
          </div>

          {/* User Type */}
          <div className="space-y-2">
            <Label htmlFor="user_type">I am a...</Label>
            <Select
              value={formData.user_type}
              onValueChange={handleUserTypeChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent className={isLedgerPath(pathname) ? "ledger" : undefined}>
                <SelectItem value="guest">General Inquiry</SelectItem>
                <SelectItem value="applicant">Student / Applicant</SelectItem>
                <SelectItem value="company">Company / Employer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Subject */}
        <div className="space-y-2">
          <Label htmlFor="subject">
            Subject <span className="text-destructive">*</span>
          </Label>
          <Input
            id="subject"
            name="subject"
            placeholder="What is your message about?"
            value={formData.subject}
            onChange={handleInputChange}
            className={errors.subject ? "border-destructive" : ""}
          />
          {errors.subject && (
            <p className="text-sm text-destructive">{errors.subject}</p>
          )}
        </div>

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="message">
            Message <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Tell us how we can help you..."
            value={formData.message}
            onChange={handleInputChange}
            className={`resize-none ${errors.message ? "border-destructive" : ""}`}
          />
          {errors.message && (
            <p className="text-sm text-destructive">{errors.message}</p>
          )}
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full bg-foreground text-background transition-colors hover:bg-brand hover:text-brand-foreground sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Send message
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
