"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Select, TextArea } from "@/components/ui/Field";
import type { ReservationFormState } from "@/types";

const initialState: ReservationFormState = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "19:00",
  guests: 2,
  occasion: "none",
  notes: "",
};

const timeSlots = [
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  "20:00", "20:30", "21:00", "21:30",
] as const;

const occasions = [
  { value: "none", label: "Just a meal" },
  { value: "birthday", label: "Birthday" },
  { value: "anniversary", label: "Anniversary" },
  { value: "business", label: "Business" },
  { value: "date", label: "Date night" },
];

export function ReservationForm() {
  const [form, setForm] = useState<ReservationFormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  const minDate = useMemo(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }, []);

  const handleChange =
    <K extends keyof ReservationFormState>(key: K) =>
    (value: ReservationFormState[K]) =>
      setForm((s) => ({ ...s, [key]: value }));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-10 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-600 text-2xl text-white">
          ✓
        </span>
        <h3 className="mt-6 font-serif text-3xl text-stone-900">
          We&apos;ve got your request, {form.name.split(" ")[0] || "friend"}.
        </h3>
        <p className="mt-3 text-stone-600">
          We&apos;ll confirm your table for {form.guests} on{" "}
          <strong>{form.date || "your selected date"}</strong> at{" "}
          <strong>{form.time}</strong> by email shortly.
        </p>
        <div className="mt-6">
          <Button
            variant="outline"
            onClick={() => {
              setForm(initialState);
              setSubmitted(false);
            }}
          >
            Make another reservation
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-900/5 sm:p-8 lg:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full name"
          required
          placeholder="Jane Cooper"
          value={form.name}
          onChange={(e) => handleChange("name")(e.target.value)}
        />
        <Input
          label="Email"
          type="email"
          required
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => handleChange("email")(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Phone"
          type="tel"
          placeholder="+1 (555) 010-0000"
          value={form.phone}
          onChange={(e) => handleChange("phone")(e.target.value)}
        />
        <Select
          label="Occasion"
          value={form.occasion}
          onChange={(e) => handleChange("occasion")(e.target.value)}
          options={occasions}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <Input
          label="Date"
          type="date"
          required
          min={minDate}
          value={form.date}
          onChange={(e) => handleChange("date")(e.target.value)}
        />
        <Select
          label="Time"
          required
          value={form.time}
          onChange={(e) => handleChange("time")(e.target.value)}
          options={timeSlots.map((t) => ({ value: t, label: t }))}
        />
        <Select
          label="Guests"
          required
          value={form.guests}
          onChange={(e) => handleChange("guests")(Number(e.target.value))}
          options={Array.from({ length: 8 }).map((_, i) => ({
            value: i + 1,
            label: `${i + 1} ${i === 0 ? "guest" : "guests"}`,
          }))}
        />
      </div>

      <TextArea
        label="Anything we should know?"
        hint="Allergies, accessibility needs, a quiet table — tell us anything."
        placeholder="Optional notes for the host"
        value={form.notes}
        onChange={(e) => handleChange("notes")(e.target.value)}
      />

      <div className="flex flex-col items-start justify-between gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-stone-500">
          We&apos;ll confirm by email within 2 hours during opening times.
        </p>
        <Button size="lg" type="submit">
          Request Reservation
        </Button>
      </div>
    </form>
  );
}
