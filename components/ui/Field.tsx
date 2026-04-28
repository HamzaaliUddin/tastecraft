"use client";

import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useId } from "react";
import { cn } from "@/lib/utils/cn";

const fieldBase =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 transition focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20";

interface LabelWrapProps {
  label: string;
  hint?: string;
  required?: boolean;
  children: (id: string) => ReactNode;
  className?: string;
}

function LabelWrap({ label, hint, required, children, className }: LabelWrapProps) {
  const id = useId();
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-[0.15em] text-stone-700"
      >
        {label}
        {required ? <span className="ml-1 text-amber-700">*</span> : null}
      </label>
      {children(id)}
      {hint ? <span className="text-xs text-stone-500">{hint}</span> : null}
    </div>
  );
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  label: string;
  hint?: string;
  wrapperClassName?: string;
};

export function Input({ label, hint, wrapperClassName, className, required, ...rest }: InputProps) {
  return (
    <LabelWrap label={label} hint={hint} required={required} className={wrapperClassName}>
      {(id) => (
        <input
          id={id}
          required={required}
          className={cn(fieldBase, className)}
          {...rest}
        />
      )}
    </LabelWrap>
  );
}

type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> & {
  label: string;
  hint?: string;
  wrapperClassName?: string;
};

export function TextArea({ label, hint, wrapperClassName, className, required, ...rest }: TextAreaProps) {
  return (
    <LabelWrap label={label} hint={hint} required={required} className={wrapperClassName}>
      {(id) => (
        <textarea
          id={id}
          required={required}
          className={cn(fieldBase, "min-h-28 resize-y", className)}
          {...rest}
        />
      )}
    </LabelWrap>
  );
}

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
  label: string;
  hint?: string;
  wrapperClassName?: string;
  options: { value: string | number; label: string }[];
};

export function Select({
  label,
  hint,
  wrapperClassName,
  className,
  options,
  required,
  ...rest
}: SelectProps) {
  return (
    <LabelWrap label={label} hint={hint} required={required} className={wrapperClassName}>
      {(id) => (
        <select id={id} required={required} className={cn(fieldBase, "appearance-none pr-10", className)} {...rest}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </LabelWrap>
  );
}
