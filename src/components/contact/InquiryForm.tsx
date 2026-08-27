"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone number is required"),
  eventDate: z.string().min(1, "Event date is required"),
  bestTime: z.string().min(1, "Please let us know the best time to reach you"),
  guestCount: z.string().optional(),
  venue: z.string().min(2, "Reception venue is required"),
  budget: z.string().optional(),
  referral: z.string().min(1, "Please tell us who referred you"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function InquiryForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (_data: FormValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    router.push("/thank-you");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            placeholder="Jane Smith"
            {...register("name")}
            className={errors.name ? "border-destructive" : ""}
          />
          {errors.name && (
            <p className="text-destructive text-xs">{errors.name.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@example.com"
            {...register("email")}
            className={errors.email ? "border-destructive" : ""}
          />
          {errors.email && (
            <p className="text-destructive text-xs">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(713) 555-0000"
            {...register("phone")}
            className={errors.phone ? "border-destructive" : ""}
          />
          {errors.phone && (
            <p className="text-destructive text-xs">{errors.phone.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="eventDate">Event Date *</Label>
          <Input
            id="eventDate"
            type="date"
            {...register("eventDate")}
            className={errors.eventDate ? "border-destructive" : ""}
          />
          {errors.eventDate && (
            <p className="text-destructive text-xs">
              {errors.eventDate.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="bestTime">Best Time to Reach You *</Label>
          <Input
            id="bestTime"
            placeholder="Weekday mornings, evenings..."
            {...register("bestTime")}
            className={errors.bestTime ? "border-destructive" : ""}
          />
          {errors.bestTime && (
            <p className="text-destructive text-xs">
              {errors.bestTime.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="guestCount">Guest Count</Label>
          <Input
            id="guestCount"
            type="number"
            placeholder="150"
            min="1"
            {...register("guestCount")}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="venue">Reception Venue *</Label>
          <Input
            id="venue"
            placeholder="Venue name and location"
            {...register("venue")}
            className={errors.venue ? "border-destructive" : ""}
          />
          {errors.venue && (
            <p className="text-destructive text-xs">{errors.venue.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="budget">Budget</Label>
          <Input
            id="budget"
            placeholder="Estimated event budget"
            {...register("budget")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="referral">Who Referred You? *</Label>
        <Input
          id="referral"
          placeholder="Friend, planner, venue, Google..."
          {...register("referral")}
          className={errors.referral ? "border-destructive" : ""}
        />
        {errors.referral && (
          <p className="text-destructive text-xs">{errors.referral.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Additional Information</Label>
        <Textarea
          id="message"
          placeholder="Tell us about your vision, style preferences, or any special requests..."
          rows={5}
          {...register("message")}
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-[#6E9478] text-black hover:bg-[#85A98E] transition-colors text-xs tracking-[0.2em] uppercase h-12 rounded-none"
      >
        {loading ? (
          <>
            <Loader2 size={14} className="animate-spin mr-2" />
            Sending...
          </>
        ) : (
          "Send Inquiry"
        )}
      </Button>

      <p className="text-center text-foreground/35 text-xs">
        We typically respond within 24 business hours.
      </p>
    </form>
  );
}
