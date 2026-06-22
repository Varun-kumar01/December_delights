"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, CreditCard, FileUp } from "lucide-react";
import { type ReactNode, type SelectHTMLAttributes, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { franchiseApplicationSchema, type FranchiseApplicationValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

const steps = [
  { title: "Personal", fields: ["fullName", "email", "mobile", "currentOccupation"] },
  { title: "Business", fields: ["city", "state", "tier", "businessExperience", "preferredLocation"] },
  { title: "Investment", fields: ["investmentCapacity", "capitalSource", "timeline"] },
  { title: "Documents", fields: ["aadhaar", "pan", "bankStatement", "addressProof", "identityProof"] },
  { title: "Terms", fields: ["acceptedTerms"] },
  { title: "Payment", fields: ["paymentMode"] },
] as const;

const defaults: FranchiseApplicationValues = {
  fullName: "",
  email: "",
  mobile: "",
  currentOccupation: "",
  city: "",
  state: "",
  tier: "TIER_1",
  investmentCapacity: "RANGE_50L_1CR",
  businessExperience: "",
  preferredLocation: "",
  capitalSource: "",
  timeline: "3-6 months",
  acceptedTerms: false,
  paymentMode: "RAZORPAY",
};

export function FranchiseApplicationForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [applicationData, setApplicationData] = useState<any>(null);
  
  const form = useForm<FranchiseApplicationValues>({
    resolver: zodResolver(franchiseApplicationSchema),
    defaultValues: defaults,
    mode: "onBlur",
  });
  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);

  const next = async () => {
    const valid = await form.trigger(Array.from(steps[step].fields) as Array<keyof FranchiseApplicationValues>);
    if (valid) setStep((value) => Math.min(value + 1, steps.length - 1));
  };

  const onSubmit = async (values: FranchiseApplicationValues) => {
    try {
      setIsLoading(true);
      setError(null);

      // Submit application without documents first
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          mobile: values.mobile,
          currentOccupation: values.currentOccupation,
          city: values.city,
          state: values.state,
          tier: values.tier,
          investmentCapacity: values.investmentCapacity,
          businessExperience: values.businessExperience,
          preferredLocation: values.preferredLocation,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit application");
      }

      const appData = await response.json();
      setApplicationData(appData.application);

      // If payment mode is Razorpay, create payment order
      if (values.paymentMode === "RAZORPAY") {
        const paymentResponse = await fetch("/api/payments/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            applicationId: appData.application.id,
            userId: appData.application.userId,
          }),
        });

        if (!paymentResponse.ok) {
          const paymentError = await paymentResponse.json();
          throw new Error(paymentError.error || "Failed to create payment order");
        }

        const paymentData = await paymentResponse.json();
        
        // Initialize Razorpay payment
        if (typeof window !== "undefined" && (window as any).Razorpay) {
          const options = {
            key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
            order_id: paymentData.order.id,
            handler: async (response: any) => {
              // Verify payment
              const verifyResponse = await fetch("/api/payments/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              });

              if (verifyResponse.ok) {
                const verifyData = await verifyResponse.json();
                setApplicationData({
                  ...appData.application,
                  payment: verifyData.payment,
                  credentials: verifyData.credentials,
                });
                setSubmitted(true);
              }
            },
            prefill: {
              name: values.fullName,
              email: values.email,
              contact: values.mobile,
            },
          };

          const razorpay = new (window as any).Razorpay(options);
          razorpay.open();
        }
      } else {
        // Manual payment mode
        setSubmitted(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Application submission error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted && applicationData) {
    return (
      <Card className="border-coffee-muted bg-white shadow-none">
        <CardContent className="p-10 text-center">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center bg-coffee-gold text-coffee-cream">
            <Check className="size-6" />
          </div>
          <h2 className="font-serif text-3xl font-semibold">Application submitted successfully</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Your franchise application has been received and is under review.
          </p>
          
          {applicationData.credentials && (
            <div className="mt-8 border border-coffee-muted bg-coffee-cream p-6 text-left">
              <h3 className="font-semibold text-coffee-brown">Your Login Credentials</h3>
              <div className="mt-3 space-y-2 text-sm">
                <p><strong>Login ID:</strong> {applicationData.credentials.loginId}</p>
                <p><strong>Temporary Password:</strong> {applicationData.credentials.tempPassword}</p>
                <p className="text-xs text-muted-foreground mt-3">Credentials have been sent to your email and mobile number. Please change your password after first login.</p>
              </div>
            </div>
          )}

          <Button asChild className="mt-8">
            <a href="/portal">Go to Portal</a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (submitted) {
    return (
      <Card className="border-coffee-muted bg-white shadow-none">
        <CardContent className="p-10 text-center">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center bg-coffee-gold text-coffee-cream">
            <Check className="size-6" />
          </div>
          <h2 className="font-serif text-3xl font-semibold">Application submitted</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Your franchise application has been received. Our team will review and contact you shortly.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-coffee-muted bg-white shadow-none">
      <div className="h-1 bg-coffee-muted">
        <div className="h-full bg-coffee-gold transition-all" style={{ width: `${progress}%` }} />
      </div>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Franchise Application</CardTitle>
        <div className="grid gap-2 pt-4 sm:grid-cols-6">
          {steps.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setStep(index)}
              className={cn("border px-3 py-2 text-sm", index === step ? "border-coffee-brown bg-coffee-brown text-coffee-cream" : "border-coffee-muted text-muted-foreground")}
              disabled={isLoading}
            >
              {item.title}
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        {error && (
          <div className="mb-6 border border-destructive bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name" error={form.formState.errors.fullName?.message}><Input {...form.register("fullName")} /></Field>
              <Field label="Email" error={form.formState.errors.email?.message}><Input type="email" {...form.register("email")} /></Field>
              <Field label="Mobile" error={form.formState.errors.mobile?.message}><Input {...form.register("mobile")} /></Field>
              <Field label="Current occupation" error={form.formState.errors.currentOccupation?.message}><Input {...form.register("currentOccupation")} /></Field>
            </div>
          )}
          {step === 1 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="City" error={form.formState.errors.city?.message}><Input {...form.register("city")} /></Field>
              <Field label="State" error={form.formState.errors.state?.message}><Input {...form.register("state")} /></Field>
              <Field label="City tier"><Select {...form.register("tier")} options={[["TIER_1", "Tier 1"], ["TIER_2", "Tier 2"], ["TIER_3", "Tier 3"]]} /></Field>
              <Field label="Preferred location" error={form.formState.errors.preferredLocation?.message}><Input {...form.register("preferredLocation")} /></Field>
              <Field label="Business experience" error={form.formState.errors.businessExperience?.message} className="md:col-span-2"><Textarea rows={5} {...form.register("businessExperience")} /></Field>
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-4 md:grid-cols-3">
              <Field label="Investment capacity"><Select {...form.register("investmentCapacity")} options={[["RANGE_50L_1CR", "50L-1Cr"], ["RANGE_1CR_2CR", "1Cr-2Cr"], ["RANGE_2CR_PLUS", "2Cr+"]]} /></Field>
              <Field label="Launch timeline"><Select {...form.register("timeline")} options={[["0-3 months", "0-3 months"], ["3-6 months", "3-6 months"], ["6-12 months", "6-12 months"]]} /></Field>
              <Field label="Capital source" error={form.formState.errors.capitalSource?.message}><Input {...form.register("capitalSource")} /></Field>
            </div>
          )}
          {step === 3 && (
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["aadhaar", "Aadhaar"],
                ["pan", "PAN"],
                ["bankStatement", "Bank statement"],
                ["addressProof", "Address proof"],
                ["identityProof", "Identity proof"],
              ].map(([name, label]) => (
                <Field key={name} label={label}>
                  <div className="flex items-center gap-3 border border-input p-3">
                    <FileUp className="size-5 text-coffee-gold" />
                    <Input type="file" className="border-0 p-0" {...form.register(name as keyof FranchiseApplicationValues)} />
                  </div>
                </Field>
              ))}
            </div>
          )}
          {step === 4 && (
            <label className="flex gap-3 border border-coffee-muted bg-coffee-cream p-5 text-sm leading-6">
              <input type="checkbox" className="mt-1 size-4" {...form.register("acceptedTerms")} />
              <span>I confirm that the information provided is accurate and I authorize December Delights to verify documents, financial eligibility, and franchise fit.</span>
            </label>
          )}
          {step === 5 && (
            <div className="grid gap-4 md:grid-cols-2">
              {["RAZORPAY", "MANUAL"].map((mode) => (
                <label key={mode} className="flex cursor-pointer items-center gap-3 border border-coffee-muted p-5">
                  <input type="radio" value={mode} {...form.register("paymentMode")} />
                  <CreditCard className="size-5 text-coffee-gold" />
                  <span className="font-medium">{mode === "RAZORPAY" ? "Pay online with Razorpay (₹10,000)" : "Manual payment review"}</span>
                </label>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between border-t pt-6">
            <Button type="button" variant="outline" disabled={step === 0 || isLoading} onClick={() => setStep((value) => Math.max(value - 1, 0))}>
              <ArrowLeft className="mr-2 size-4" />
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" onClick={next} disabled={isLoading}>
                Continue
                <ArrowRight className="ml-2 size-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Processing..." : "Submit Application"}
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({ label, error, children, className }: { label: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("grid gap-2 text-sm font-medium", className)}>
      {label}
      {children}
      {error ? <span className="text-xs text-destructive">{error}</span> : null}
    </label>
  );
}

function Select({ options, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { options: string[][] }) {
  return (
    <select className="h-9 w-full border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50" {...props}>
      {options.map(([value, label]) => (
        <option key={value} value={value}>{label}</option>
      ))}
    </select>
  );
}
